// =============================================
// SKATE — FFmpeg Renderer (Cross-Platform)
// =============================================

import { spawnSync } from "child_process";
import path from "path";
import fs from "fs";
import { generateSRT, generateASS } from "./subtitles.js";
import { ensureFontForRender } from "./fonts.js";
import { buildEnhancementFilters, runOptionalAIUpscale } from "./enhancer.js";

const IS_WINDOWS = process.platform === "win32";

export function getOutputDimensions(aspectRatio = '9:16', quality = '1080p') {
  const q = String(quality || '1080p').toLowerCase();
  const is720p = q === '720p';
  const is4k = q === '4k';
  switch (aspectRatio) {
    case '16:9':
      return {
        outW: is4k ? 3840 : is720p ? 1280 : 1920,
        outH: is4k ? 2160 : is720p ? 720 : 1080,
        cropRatioW: 16,
        cropRatioH: 9,
      };
    case '9:16':
      return {
        outW: is4k ? 2160 : is720p ? 720 : 1080,
        outH: is4k ? 3840 : is720p ? 1280 : 1920,
        cropRatioW: 9,
        cropRatioH: 16,
      };
    case '1:1':
    default:
      return {
        outW: is4k ? 2160 : is720p ? 720 : 1080,
        outH: is4k ? 2160 : is720p ? 720 : 1080,
        cropRatioW: 1,
        cropRatioH: 1,
      };
  }
}

/**
 * Render selected clips with subtitles
 */
export async function renderClips(sourceFile, selected, subtitleStyle, outputDir, onLog) {
  const clipsDir = path.join(outputDir, "clips");
  const captionsDir = path.join(outputDir, "captions");
  fs.mkdirSync(clipsDir, { recursive: true });
  fs.mkdirSync(captionsDir, { recursive: true });

  for (let i = 0; i < selected.length; i++) {
    const chunk = selected[i];
    const clipNum = String(i + 1).padStart(2, "0");

    if (onLog) onLog(`Rendering clip ${clipNum}/${String(selected.length).padStart(2, "0")}...`);

    const clipPath = path.join(clipsDir, `clip-${clipNum}.mp4`);
    const srtPath = path.join(captionsDir, `clip-${clipNum}.srt`);
    const assPath = path.join(captionsDir, `clip-${clipNum}.ass`);

    // Determine actual start/end based on custom editor settings if present
    const actualStart = Number(chunk.custom?.editStart ?? chunk.chunk.start);
    const actualEnd = Number(chunk.custom?.editEnd ?? chunk.chunk.end);

    const { outW, outH } = getOutputDimensions(chunk.custom?.aspectRatio || '9:16', chunk.custom?.quality || '1080p');

    const captionStyle = { ...(chunk.custom?.captionStyle || {}) };
    const { fontName, fontsDir } = await ensureFontForRender(captionStyle.fontFamily);
    if (fontName) captionStyle.fontFamily = fontName;

    // Use manually edited words from custom editor state when present
    const clipWords = Array.isArray(chunk.custom?.words)
      ? chunk.custom.words
      : (chunk.chunk.words || []);

    // Generate subtitle files aligned to clip start and output dimensions
    fs.writeFileSync(srtPath, generateSRT(clipWords, subtitleStyle, actualStart));
    fs.writeFileSync(
      assPath,
      generateASS(clipWords, subtitleStyle, actualStart, {
        playResX: outW,
        playResY: outH,
        subX: chunk.custom?.subX,
        subY: chunk.custom?.subY,
        captionStyle,
      })
    );

    // Cut and render clip
    await cutClip(sourceFile, clipPath, actualStart, actualEnd, assPath, { ...chunk.custom, fontsDir });
  }
}

/**
 * Cut a single clip with FFmpeg
 */
async function cutClip(sourceFile, outputPath, start, end, assPath, customData = {}) {
  const duration = Math.max(0.1, end - start);
  const tempRaw = outputPath.replace(".mp4", "-raw.mp4");

  // Helper to ensure values are valid numbers
  const getNum = (val, def) => {
    const n = Number(val);
    return isNaN(n) ? def : n;
  };

  // Editor parameters
  const zoom = Math.max(getNum(customData.zoom, 1.0), 0.001); // Prevent division by zero
  const normPanX = getNum(customData.normPanX, 0.0);
  const normPanY = getNum(customData.normPanY, 0.0);
  const bright = getNum(customData.brightness, 0.0);
  const contrast = getNum(customData.contrast, 1.0);
  const exposure = getNum(customData.exposure, 0.0);
  const saturation = getNum(customData.saturation, 1.0);
  const sharpen = getNum(customData.sharpen, 0.0);
  const aspectRatio = customData.aspectRatio || '9:16';
  // Captions enabled by default unless explicitly set to false
  const captionsEnabled = customData.captionsEnabled !== false;
  const quality = customData.quality || '1080p';

  // Determine output dimensions and crop ratios based on aspect ratio and quality
  const { outW, outH, cropRatioW, cropRatioH } = getOutputDimensions(aspectRatio, quality);

  // 1. Zoom calculation based on selected aspect ratio
  const cropW = `min(iw, ih*(${cropRatioW}/${cropRatioH})/${zoom})`;
  const cropH = `min(ih, ih/${zoom})`;

  // 2. Pan calculation
  const xExp = `(iw-${cropW})/2 - (${normPanX}*ih/${zoom})`;
  const yExp = `(ih-${cropH})/2 - (${normPanY}*ih/${zoom})`;
  
  // 3. Filters (crop, high-quality lanczos scale, denoise, color, sharpen, FPS)
  const enhanceCfg = customData.enhance || {};
  const enhanceQuality = enhanceCfg.exportQuality || 'high';
  const crfMap = { fast: '24', high: '20', ultra: '16' };
  const crf = crfMap[enhanceQuality] || '22';
  const presetMap = { fast: 'ultrafast', high: 'fast', ultra: 'medium' };
  const preset = presetMap[enhanceQuality] || 'ultrafast';

  const enhanceFilters = buildEnhancementFilters(enhanceCfg, {
    brightness: bright,
    exposure,
    contrast,
    saturation,
    sharpen,
  });

  const filterParts = [
    `crop='${cropW}':'${cropH}':'${xExp}':'${yExp}'`,
    `scale=${outW}:${outH}:flags=lanczos`,
    ...enhanceFilters,
  ];

  const filter = filterParts.join(",");

  await runFFmpegAsync([
    "-ss", String(start),
    "-i", sourceFile,
    "-t", String(duration),
    "-vf", filter,
    "-c:v", "libx264",
    "-preset", preset,
    "-crf", crf,
    "-pix_fmt", "yuv420p",
    "-c:a", "aac",
    "-b:a", "128k",
    "-y",
    tempRaw,
  ]);

  if (enhanceCfg.aiUpscale) {
    const aiTemp = tempRaw.replace("-raw.mp4", "-ai.mp4");
    try {
      await runOptionalAIUpscale(tempRaw, aiTemp, { scale: quality === '4k' ? 2 : 2 });
      if (fs.existsSync(aiTemp)) {
        fs.renameSync(aiTemp, tempRaw);
      }
    } catch (aiErr) {
      console.warn(`[Renderer] AI upscale skipped (${aiErr.message}); keeping FFmpeg lanczos output.`);
    }
  }

  if (!fs.existsSync(tempRaw)) {
    throw new Error(`Render failed for segment ${start}s-${end}s: Output file not created`);
  }

  // Step 2: Burn subtitles (only if captions are enabled and ASS file exists)
  if (captionsEnabled && assPath && fs.existsSync(assPath) && fs.existsSync(tempRaw)) {
    const assStat = fs.statSync(assPath);
    console.log(`[Renderer] Subtitle file: ${assPath} (${assStat.size} bytes)`);

    // On Windows, escape backslashes and colons in the ASS path for FFmpeg filter
    const escapeFFmpegPath = (p) => p.replace(/\\/g, "/").replace(/:/g, "\\:");
    let subFilter;
    if (IS_WINDOWS) {
      const escapedAss = escapeFFmpegPath(assPath);
      subFilter = customData.fontsDir
        ? `ass='${escapedAss}':fontsdir='${escapeFFmpegPath(customData.fontsDir)}'`
        : `ass='${escapedAss}'`;
    } else {
      subFilter = customData.fontsDir
        ? `ass=${assPath}:fontsdir=${customData.fontsDir}`
        : `ass=${assPath}`;
    }

    try {
      console.log(`[Renderer] Burning ASS subtitles with filter: ${subFilter}`);
      await runFFmpegAsync([
        "-i", tempRaw,
        "-vf", subFilter,
        "-c:a", "copy",
        "-y",
        outputPath,
      ]);
      console.log(`[Renderer] Subtitles successfully burned into: ${outputPath}`);
      // Clean up temp file
      try { fs.unlinkSync(tempRaw); } catch (e) {}
    } catch (e) {
      console.warn(`[Renderer] Subtitle burning failed (${e.message}), falling back to raw video without captions.`);
      // If subtitle burn fails, just use the raw file
      fs.renameSync(tempRaw, outputPath);
    }
  } else if (fs.existsSync(tempRaw)) {
    console.log(`[Renderer] Captions not enabled or ASS missing (enabled: ${captionsEnabled}, exists: ${fs.existsSync(assPath)})`);
    fs.renameSync(tempRaw, outputPath);
  }
}

function runFFmpegAsync(args) {
  return new Promise((resolve, reject) => {
    import("child_process").then(({ spawn }) => {
      const child = spawn("ffmpeg", args, { windowsHide: true });
      let stderrData = "";
      child.stderr.on("data", (data) => stderrData += data.toString());
      child.on("close", (code) => {
        if (code !== 0) return reject(new Error(`FFmpeg exited with ${code}: ${stderrData.slice(-500)}`));
        resolve();
      });
      child.on("error", (err) => reject(err));
    });
  });
}
