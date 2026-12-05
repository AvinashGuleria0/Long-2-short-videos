import { describe, it, expect } from "bun:test";
import { chunkTranscript } from "../src/chunker.js";
import { scoreChunk } from "../src/scorer.js";
import { selectClips } from "../src/ranker.js";
import { generateSRT, generateASS, buildWordsForSegment, hexToASSColor } from "../src/subtitles.js";
import { getOutputDimensions } from "../src/renderer.js";
import { validateFontBuffer, CURATED_FONTS } from "../src/fonts.js";
import {
  containsDevanagari,
  transliterateDevanagariDeterministic,
  normalizeTranscriptToRomanHinglish,
} from "../src/hinglish.js";
import { detectEnhancerCapabilities, buildEnhancementFilters } from "../src/enhancer.js";
import { getLLMConfig } from "../src/llm.js";
import { checkDependencies } from "../src/doctor.js";

describe("L2S Core Unit Tests", () => {
  it("should check system dependencies", async () => {
    const deps = await checkDependencies();
    expect(deps).toHaveProperty("ffmpeg");
    expect(deps).toHaveProperty("ytdlp");
    expect(deps).toHaveProperty("groq");
    expect(deps).toHaveProperty("ollama");
  }, 10000);

  it("should load LLM configuration properly", () => {
    const config = getLLMConfig();
    expect(["groq", "ollama"]).toContain(config.provider);
    expect(config).toHaveProperty("ollamaUrl");
  });

  it("should chunk transcript segments cleanly into chunks", () => {
    const mockTranscript = {
      language: "en",
      duration: 120,
      segments: [
        { start: 0, end: 15, text: "Hello everyone, welcome to this video.", words: [] },
        { start: 15, end: 40, text: "Today we are discussing something truly revolutionary.", words: [] },
        { start: 40, end: 70, text: "The secret to growing your audience is consistency and hooks.", words: [] },
        { start: 70, end: 100, text: "If you don't grab attention in the first three seconds, they will swipe away.", words: [] },
        { start: 100, end: 120, text: "Let's summarize everything we talked about today.", words: [] },
      ],
    };

    const chunks = chunkTranscript(mockTranscript);
    expect(chunks.length).toBeGreaterThan(0);
    for (const chunk of chunks) {
      const duration = chunk.end - chunk.start;
      expect(duration).toBeGreaterThan(0);
      expect(duration).toBeLessThanOrEqual(100);
      expect(chunk.text.length).toBeGreaterThan(0);
    }
  });

  it("should heuristically score transcript chunks", () => {
    const sampleChunk = {
      start: 0,
      end: 25,
      text: "Stop scrolling right now! The biggest secret that nobody tells you is unbelievable.",
      words: [],
    };

    const scored = scoreChunk(sampleChunk);
    expect(scored).toHaveProperty("total");
    expect(scored.total).toBeGreaterThanOrEqual(0);
    expect(scored.total).toBeLessThanOrEqual(100);
    expect(scored).toHaveProperty("speakingRate");
    expect(scored).toHaveProperty("engagementHooks");
  });

  it("should select non-overlapping clips based on rank", () => {
    const scoredChunks = [
      {
        index: 0,
        chunk: { start: 0, end: 30, text: "Clip 1" },
        heuristic: { total: 80 },
      },
      {
        index: 1,
        chunk: { start: 20, end: 45, text: "Clip 2 (overlapping Clip 1)" },
        heuristic: { total: 70 },
      },
      {
        index: 2,
        chunk: { start: 50, end: 80, text: "Clip 3" },
        heuristic: { total: 85 },
      },
    ];

    const ranked = [
      { title: "Best Clip", score: 9, start: 50, end: 80 },
      { title: "Second Best Clip", score: 8, start: 0, end: 30 },
      { title: "Overlapping Clip", score: 7, start: 20, end: 45 },
    ];

    const selected = selectClips(ranked, scoredChunks, 2, 15, 60);
    expect(selected.length).toBe(2);
    // Overlapping clip should be excluded
    const starts = selected.map((s) => s.chunk.start);
    expect(starts).toContain(50);
    expect(starts).toContain(0);
    expect(starts).not.toContain(20);
  });

  it("should generate valid SRT and ASS subtitles", () => {
    const words = [
      { word: "Hello", start: 1.0, end: 1.5 },
      { word: "world", start: 1.5, end: 2.0 },
    ];

    const srt = generateSRT(words, "clean", 0);
    expect(srt).toContain("-->");
    expect(srt).toContain("Hello");

    const ass = generateASS(words, "tiktok", 0);
    expect(ass).toContain("[Script Info]");
    expect(ass).toContain("[V4+ Styles]");
    expect(ass).toContain("Dialogue:");
    expect(ass).toContain("{\\an5\\pos(540,1267)}");
  });

  it("should map normalized subtitle X/Y coordinates to ASS PlayRes and clamp bounds", () => {
    const words = [{ word: "Test", start: 0.0, end: 0.5 }];

    const assCustom = generateASS(words, "tiktok", 0, {
      playResX: 1080,
      playResY: 1920,
      subX: 0.25,
      subY: 0.75,
    });
    expect(assCustom).toContain("PlayResX: 1080");
    expect(assCustom).toContain("PlayResY: 1920");
    expect(assCustom).toContain("{\\an5\\pos(270,1440)}");

    // Out-of-bounds values should clamp to 0.02..0.98
    const assClamped = generateASS(words, "tiktok", 0, {
      playResX: 1000,
      playResY: 1000,
      subX: -0.5,
      subY: 1.5,
    });
    expect(assClamped).toContain("{\\an5\\pos(20,980)}");
  });

  it("should compute output dimensions for aspect ratios and quality presets", () => {
    expect(getOutputDimensions("9:16", "1080p")).toEqual({ outW: 1080, outH: 1920, cropRatioW: 9, cropRatioH: 16 });
    expect(getOutputDimensions("9:16", "720p")).toEqual({ outW: 720, outH: 1280, cropRatioW: 9, cropRatioH: 16 });
    expect(getOutputDimensions("16:9", "1080p")).toEqual({ outW: 1920, outH: 1080, cropRatioW: 16, cropRatioH: 9 });
    expect(getOutputDimensions("1:1", "1080p")).toEqual({ outW: 1080, outH: 1080, cropRatioW: 1, cropRatioH: 1 });
  });

  it("should rebuild edited caption segments while preserving or redistributing word timings", () => {
    const original = [
      { word: "Helo", start: 1.0, end: 1.4 },
      { word: "wrld", start: 1.4, end: 2.0 },
    ];

    // Same word count: preserve relative timings
    const corrected = buildWordsForSegment("Hello world", 1.0, 2.0, original);
    expect(corrected.length).toBe(2);
    expect(corrected[0]).toEqual({ word: "Hello", start: 1.0, end: 1.4 });
    expect(corrected[1]).toEqual({ word: "world", start: 1.4, end: 2.0 });

    // Added words: distribute evenly across [1.0, 2.5]
    const expanded = buildWordsForSegment("Hello my world", 1.0, 2.5, original);
    expect(expanded.length).toBe(3);
    expect(expanded[0].start).toBe(1.0);
    expect(expanded[2].end).toBe(2.5);

    const ass = generateASS(expanded, "tiktok", 0);
    expect(ass).toContain("Hello");
    expect(ass).toContain("my");
    expect(ass).toContain("world");
  });

  it("should validate TTF/OTF font buffers and provide curated font categories", () => {
    expect(CURATED_FONTS.length).toBeGreaterThanOrEqual(35);
    const categories = new Set(CURATED_FONTS.map((f) => f.category));
    expect(categories.has("Bold & Viral")).toBe(true);
    expect(categories.has("Serif & Cinematic")).toBe(true);
    expect(categories.has("Handwritten & Script")).toBe(true);

    const validTTF = Buffer.concat([Buffer.from([0x00, 0x01, 0x00, 0x00]), Buffer.alloc(16)]);
    expect(validateFontBuffer(validTTF, "MyFont.ttf").valid).toBe(true);

    const validOTF = Buffer.concat([Buffer.from("OTTO", "ascii"), Buffer.alloc(16)]);
    expect(validateFontBuffer(validOTF, "MyFont.otf").valid).toBe(true);

    expect(validateFontBuffer(validTTF, "MyFont.exe").valid).toBe(false);
    expect(validateFontBuffer(Buffer.from("NOTAFONT12345"), "bad.ttf").valid).toBe(false);
  });

  it("should apply custom captionStyle options to ASS output", () => {
    expect(hexToASSColor("#FF0000", 1)).toBe("&H000000FF");
    expect(hexToASSColor("#00FF00", 0.5)).toBe("&H8000FF00");

    const words = [{ word: "Styled", start: 0, end: 1 }];
    const ass = generateASS(words, "custom", 0, {
      playResX: 1080,
      playResY: 1920,
      captionStyle: {
        fontFamily: "Anton",
        fontSize: 100,
        bold: false,
        italic: true,
        align: "left",
        textColor: "#FF0000",
        highlightColor: "#00FF00",
        bgColor: "#000000",
        bgOpacity: 0.75,
        letterSpacing: 3,
      },
    });
    expect(ass).toContain("Style: Default,Anton,100,&H000000FF");
    expect(ass).toContain(",0,-1,0,0,100,100,3,0,3,");
    expect(ass).toContain("{\\an4\\pos(540,1267)}");
    expect(ass).toContain("{\\c&H00FF00&\\fscx115\\fscy115}Styled{\\c&H0000FF&\\fscx100\\fscy100}");
  });

  it("should detect Devanagari and convert mixed Hindi-English transcripts to Roman Hinglish", async () => {
    expect(containsDevanagari("Hello guys आज हम GTA 6")).toBe(true);
    expect(containsDevanagari("Hello guys aaj hum GTA 6")).toBe(false);

    const romanFallback = transliterateDevanagariDeterministic("Hello guys आज हम GTA 6 खेलेंगे");
    expect(containsDevanagari(romanFallback)).toBe(false);
    expect(romanFallback).toContain("Hello guys");
    expect(romanFallback).toContain("GTA 6");

    const sampleTranscript = {
      language: "hi",
      duration: 4.0,
      segments: [
        {
          start: 0.0,
          end: 2.0,
          text: "Hello guys आज हम GTA 6 खेलने वाले हैं",
          words: [],
        },
        {
          start: 2.0,
          end: 4.0,
          text: "Let's go bro",
          words: [
            { word: "Let's", start: 2.0, end: 2.5 },
            { word: "go", start: 2.5, end: 3.0 },
            { word: "bro", start: 3.0, end: 4.0 },
          ],
        },
      ],
    };

    const normalized = await normalizeTranscriptToRomanHinglish(sampleTranscript, { useLLM: false });
    expect(normalized.script).toBe("roman-hinglish");
    expect(containsDevanagari(normalized.segments[0].text)).toBe(false);
    expect(normalized.segments[0].text).toContain("GTA 6");
    expect(normalized.segments[0].words.length).toBeGreaterThan(0);
    expect(normalized.segments[0].words[0].start).toBeGreaterThanOrEqual(0);
    expect(normalized.segments[1].text).toBe("Let's go bro");
  });

  it("should detect enhancer capabilities and build valid FFmpeg enhancement filter chains", () => {
    const caps = detectEnhancerCapabilities();
    expect(caps).toHaveProperty("ffmpeg");
    expect(caps).toHaveProperty("backends");
    expect(caps.backends).toHaveProperty("realesrgan");
    expect(caps.backends).toHaveProperty("rife");
    expect(caps.backends).toHaveProperty("gfpgan");

    expect(getOutputDimensions("9:16", "4k")).toEqual({ outW: 2160, outH: 3840, cropRatioW: 9, cropRatioH: 16 });

    const filters = buildEnhancementFilters(
      { denoise: 0.5, sharpen: 0.4, targetFps: 60, frameInterp: true },
      { brightness: 0.1, exposure: 0.0, contrast: 1.1, saturation: 1.2, sharpen: 0.2 }
    );
    expect(filters.some((f) => f.startsWith("hqdn3d="))).toBe(true);
    expect(filters.some((f) => f.startsWith("eq=brightness=0.1:contrast=1.1:saturation=1.2"))).toBe(true);
    expect(filters.some((f) => f.startsWith("unsharp=5:5:0.60"))).toBe(true);
    expect(filters.some((f) => f.startsWith("minterpolate=fps=60"))).toBe(true);
  });
});
