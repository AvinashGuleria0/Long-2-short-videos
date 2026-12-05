// =============================================
// SKATE — Subtitle Generator (SRT + ASS)
// =============================================

const MAX_LINE_LENGTH = 42;
const MAX_DISPLAY_DURATION = 3.5;

export const DEFAULT_SUBTITLE_X = 0.5;
export const DEFAULT_SUBTITLE_Y = 0.66;

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function normalizeCoord(val, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return clamp(n, 0.02, 0.98);
}

/**
 * Convert #RRGGBB hex + optional opacity (0..1) into ASS &HAABBGGRR format.
 * Note: ASS alpha 00 is opaque, FF is fully transparent.
 */
export function hexToASSColor(hex = "#FFFFFF", opacity = 1) {
  const clean = String(hex || "#FFFFFF").replace("#", "").trim();
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean.padEnd(6, "0").slice(0, 6);
  const r = full.slice(0, 2).toUpperCase();
  const g = full.slice(2, 4).toUpperCase();
  const b = full.slice(4, 6).toUpperCase();
  const alphaByte = Math.round((1 - clamp(Number(opacity ?? 1), 0, 1)) * 255)
    .toString(16)
    .padStart(2, "0")
    .toUpperCase();
  return `&H${alphaByte}${b}${g}${r}`;
}

/**
 * Generate SRT subtitle file content
 */
export function generateSRT(words, _style = "minimal", offset = 0) {
  const groups = groupWordsIntoCaptions(words, offset);
  return groups.map((group, i) => formatSRTBlock(i + 1, group)).join("\n\n");
}

/**
 * Generate ASS subtitle file content with resolution-independent X/Y positioning & styling
 */
export function generateASS(words, _style = "minimal", offset = 0, options = {}) {
  const groups = groupWordsIntoCaptions(words, offset);

  const playResX = Math.max(1, Math.round(Number(options.playResX) || 1080));
  const playResY = Math.max(1, Math.round(Number(options.playResY) || 1920));
  const subX = normalizeCoord(options.subX, DEFAULT_SUBTITLE_X);
  const subY = normalizeCoord(options.subY, DEFAULT_SUBTITLE_Y);

  const posX = Math.round(subX * playResX);
  const posY = Math.round(subY * playResY);
  const scaleRatio = playResY / 1920;

  const styleCfg = options.captionStyle || {};
  const fontName = String(styleCfg.fontFamily || "Arial Black").replace(/[,]/g, "").trim() || "Arial Black";
  const baseSize = Number(styleCfg.fontSize) || 90;
  const fontSize = Math.max(28, Math.round(baseSize * scaleRatio));
  const boldFlag = styleCfg.bold === false ? 0 : -1;
  const italicFlag = styleCfg.italic ? -1 : 0;

  const textColor = styleCfg.textColor || "#FFFFFF";
  const highlightColor = styleCfg.highlightColor || "#FFFF00";
  const outlineColor = styleCfg.outlineColor || "#000000";
  const outlineWidth = Math.max(0, Math.round((Number(styleCfg.outlineWidth ?? 8)) * scaleRatio));
  const shadowSize = Math.max(0, Math.round((Number(styleCfg.shadow ?? 6)) * scaleRatio));
  const letterSpacing = Number(styleCfg.letterSpacing ?? 0) || 0;

  const bgOpacity = clamp(Number(styleCfg.bgOpacity ?? 0), 0, 1);
  const bgColor = styleCfg.bgColor || "#000000";
  const hasBgBox = bgOpacity > 0.01;
  const borderStyle = hasBgBox ? 3 : 1;

  const primaryASS = hexToASSColor(textColor, 1);
  const highlightASS = hexToASSColor(highlightColor, 1).replace(/^&H[0-9A-F]{2}/, "&H") + "&";
  const primaryResetASS = primaryASS.replace(/^&H[0-9A-F]{2}/, "&H") + "&";
  const outlineASS = hasBgBox ? hexToASSColor(bgColor, bgOpacity) : hexToASSColor(outlineColor, 1);
  const backASS = hexToASSColor("#000000", hasBgBox ? bgOpacity : 0.65);

  const alignMap = { left: 4, center: 5, right: 6 };
  const anTag = alignMap[styleCfg.align] || 5;

  const header = `[Script Info]
ScriptType: v4.00+
PlayResX: ${playResX}
PlayResY: ${playResY}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,${fontName},${fontSize},${primaryASS},&H000000FF,${outlineASS},${backASS},${boldFlag},${italicFlag},0,0,100,100,${letterSpacing},0,${borderStyle},${hasBgBox ? Math.max(8, outlineWidth) : outlineWidth},${shadowSize},${anTag},40,40,40,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;

  const events = [];
  for (const group of groups) {
    if (!group.words || group.words.length === 0) continue;
    
    for (let i = 0; i < group.words.length; i++) {
      const activeWord = group.words[i];
      const start = formatASSTime(activeWord.start);
      // Extend the end time to the start of the next word if it exists, otherwise to the group end
      const nextWord = group.words[i + 1];
      const end = formatASSTime(nextWord ? nextWord.start : group.end);
      
      let lineText = `{\\an${anTag}\\pos(${posX},${posY})}`;
      for (let j = 0; j < group.words.length; j++) {
        const w = group.words[j].word.trim();
        if (j === i) {
          lineText += `{\\c${highlightASS}\\fscx115\\fscy115}${w}{\\c${primaryResetASS}\\fscx100\\fscy100} `;
        } else {
          lineText += `${w} `;
        }
      }
      
      events.push(`Dialogue: 0,${start},${end},Default,,0,0,0,,${lineText.trim()}`);
    }
  }

  return header + events.join("\n");
}

export function groupWordsIntoCaptions(words, offset = 0) {
  if (!words || words.length === 0) return [];

  const groups = [];
  let currentStart = Math.max(0, words[0].start - offset);
  let currentEnd = Math.max(0, words[0].end - offset);
  let currentWords = [];
  let currentLength = 0;

  for (const word of words) {
    const wordText = (word.word || "").trim();
    if (!wordText) continue;

    const wordStart = Math.max(0, word.start - offset);
    const wordEnd = Math.max(0, word.end - offset);

    const newLength = currentLength + wordText.length + (currentLength > 0 ? 1 : 0);
    const displayDuration = wordEnd - currentStart;

    if ((newLength > MAX_LINE_LENGTH || displayDuration > MAX_DISPLAY_DURATION) && currentLength > 0) {
      groups.push({ start: currentStart, end: currentEnd, words: currentWords });
      currentStart = wordStart;
      currentEnd = wordEnd;
      currentWords = [{ ...word, start: wordStart, end: wordEnd }];
      currentLength = wordText.length;
    } else {
      currentWords.push({ ...word, start: wordStart, end: wordEnd });
      currentEnd = wordEnd;
      currentLength = newLength;
    }
  }

  if (currentWords.length > 0) {
    groups.push({ start: currentStart, end: currentEnd, words: currentWords });
  }
  return groups;
}

/**
 * Rebuild a word list when a caption segment's text or timing is edited.
 * Preserves per-word timestamps if the word count is unchanged; otherwise
 * distributes timestamps evenly across [segStart, segEnd].
 */
export function buildWordsForSegment(newText, segStart, segEnd, existingWords = []) {
  const tokens = String(newText || "").trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const start = Math.max(0, Number(segStart) || 0);
  const end = Math.max(start + 0.1, Number(segEnd) || start + 1);

  // If word count matches and existing words have valid timings, scale/keep them
  if (
    Array.isArray(existingWords) &&
    existingWords.length === tokens.length &&
    existingWords.length > 0
  ) {
    const oldStart = existingWords[0].start;
    const oldEnd = existingWords[existingWords.length - 1].end;
    const oldDur = oldEnd - oldStart;
    const newDur = end - start;

    return tokens.map((token, idx) => {
      const orig = existingWords[idx];
      if (oldDur > 0.01) {
        const relStart = (orig.start - oldStart) / oldDur;
        const relEnd = (orig.end - oldStart) / oldDur;
        return {
          word: token,
          start: Number((start + relStart * newDur).toFixed(3)),
          end: Number((start + relEnd * newDur).toFixed(3)),
        };
      }
      const step = newDur / tokens.length;
      return {
        word: token,
        start: Number((start + idx * step).toFixed(3)),
        end: Number((start + (idx + 1) * step).toFixed(3)),
      };
    });
  }

  // Otherwise distribute timestamps evenly across [start, end]
  const step = (end - start) / tokens.length;
  return tokens.map((token, idx) => ({
    word: token,
    start: Number((start + idx * step).toFixed(3)),
    end: Number((start + (idx + 1) * step).toFixed(3)),
  }));
}

function formatSRTBlock(index, group) {
  const text = group.words.map(w => w.word.trim()).join(" ");
  return `${index}\n${formatTime(group.start)} --> ${formatTime(group.end)}\n${text}`;
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

function formatASSTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const cs = Math.floor((seconds % 1) * 100);
  return `${pad(h)}:${pad(m)}:${pad(s)}.${pad(cs, 2)}`;
}

function pad(num, length = 2) {
  return String(num).padStart(length, "0");
}
