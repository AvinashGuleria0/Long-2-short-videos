// =============================================
// L2S — Roman Hinglish Normalization & Transliteration
// =============================================

import { queryLLM } from "./llm.js";
import { buildWordsForSegment } from "./subtitles.js";

const DEVANAGARI_RE = /[\u0900-\u097F]/;

export function containsDevanagari(text) {
  return DEVANAGARI_RE.test(String(text || ""));
}

export const HINGLISH_WHISPER_PROMPT =
  "Hello guys aaj hum GTA 6 khelne vale hain, let's go! Video ko like aur subscribe kar dena.";

// Deterministic Devanagari -> Roman transliteration fallback (used if LLM is unavailable)
const CONSONANTS = {
  "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "ng",
  "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "ny",
  "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n",
  "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n",
  "प": "p", "फ": "ph", "ब": "b", "भ": "bh", "म": "m",
  "य": "y", "र": "r", "ल": "l", "व": "v",
  "श": "sh", "ष": "sh", "स": "s", "ह": "h",
  "क़": "q", "ख़": "kh", "ग़": "gh", "ज़": "z", "ड़": "r", "ढ़": "rh", "फ़": "f",
};

const VOWELS = {
  "अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo",
  "ऋ": "ri", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au",
};

const MATRAS = {
  "ा": "aa", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo",
  "ृ": "ri", "े": "e", "ै": "ai", "ो": "o", "ौ": "au",
};

const HALANT = "्";
const NUKTA = "़";
const ANUSVARA = "ं";
const CHANDRABINDU = "ँ";
const VISARGA = "ः";

/**
 * Fast offline Devanagari -> Roman script transliterator (fallback when LLM fails).
 */
export function transliterateDevanagariDeterministic(input) {
  const str = String(input || "");
  if (!containsDevanagari(str)) return str;

  let out = "";
  const chars = Array.from(str);

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const next = chars[i + 1];

    if (VOWELS[ch]) {
      out += VOWELS[ch];
      continue;
    }

    // Handle nukta-combined consonant if present
    let base = ch;
    if (next === NUKTA && CONSONANTS[ch + NUKTA]) {
      base = ch + NUKTA;
      i++;
    }

    if (CONSONANTS[base]) {
      const after = chars[i + 1];
      if (after === HALANT) {
        out += CONSONANTS[base];
        i++;
      } else if (after && MATRAS[after]) {
        out += CONSONANTS[base] + MATRAS[after];
        i++;
      } else {
        // Omit inherent 'a' at end of word/string for natural Hinglish
        const isWordEnd = !after || !DEVANAGARI_RE.test(after);
        out += CONSONANTS[base] + (isWordEnd ? "" : "a");
      }
      continue;
    }

    if (ch === ANUSVARA || ch === CHANDRABINDU) {
      out += "n";
      continue;
    }
    if (ch === VISARGA) {
      out += "h";
      continue;
    }
    if (ch === "।") {
      out += ".";
      continue;
    }
    if (!DEVANAGARI_RE.test(ch)) {
      out += ch;
    }
  }

  return out.replace(/\s+/g, " ").trim();
}

/**
 * Convert Devanagari/mixed Hindi-English segments to natural Roman Hinglish
 * using the configured LLM (with deterministic transliteration fallback),
 * preserving segment boundaries and word-level timestamps.
 */
export async function normalizeTranscriptToRomanHinglish(transcript, options = {}) {
  if (!transcript || !Array.isArray(transcript.segments)) return transcript;

  const segmentsNeedingNorm = transcript.segments
    .map((seg, idx) => ({ idx, text: (seg.text || "").trim() }))
    .filter((item) => containsDevanagari(item.text));

  if (segmentsNeedingNorm.length === 0) {
    return transcript;
  }

  const batchSize = 20;
  const convertedMap = new Map();

  if (options.useLLM !== false) {
    for (let i = 0; i < segmentsNeedingNorm.length; i += batchSize) {
      const batch = segmentsNeedingNorm.slice(i, i + batchSize);
      const prompt = `Convert each transcript line below into natural Roman Hinglish (English alphabet ONLY, NO Devanagari script).

Rules:
- Write spoken Hindi phonetically in Roman letters (e.g., "आज हम खेलेंगे" -> "aaj hum khelenge", "कैसे हो" -> "kaise ho", "करने वाले हैं" -> "karne vale hain").
- Do NOT translate Hindi meaning into English.
- Keep English words, gaming terms, and names in normal English spelling (e.g., GTA 6, FPS, Discord, guys, bro).
- Preserve punctuation naturally.
- Return ONLY valid JSON: { "lines": [ { "idx": <number>, "text": "<roman hinglish>" } ] }

Input:
${JSON.stringify(batch)}`;

      try {
        const raw = await queryLLM({
          systemPrompt: "You convert Hindi/Hinglish speech transcripts into clean Roman Hinglish (ASCII/English alphabet only). Never output Devanagari. Never translate Hindi into English.",
          prompt,
          temperature: 0.1,
          maxTokens: 2000,
          jsonMode: true,
        });

        const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
        const lines = Array.isArray(parsed) ? parsed : (parsed.lines || []);
        for (const line of lines) {
          if (typeof line?.idx === "number" && typeof line?.text === "string" && line.text.trim()) {
            const cleaned = containsDevanagari(line.text)
              ? transliterateDevanagariDeterministic(line.text)
              : line.text.trim();
            convertedMap.set(line.idx, cleaned);
          }
        }
      } catch (err) {
        console.warn(`[Hinglish] LLM normalization batch failed (${err.message}), using deterministic fallback.`);
      }
    }
  }

  const updatedSegments = transcript.segments.map((seg, idx) => {
    const rawText = (seg.text || "").trim();
    if (!containsDevanagari(rawText)) return seg;

    const romanText = convertedMap.get(idx) || transliterateDevanagariDeterministic(rawText);
    const updatedWords = buildWordsForSegment(romanText, seg.start, seg.end, seg.words || []);
    return {
      ...seg,
      text: romanText,
      words: updatedWords,
    };
  });

  return {
    ...transcript,
    script: "roman-hinglish",
    segments: updatedSegments,
  };
}
