// =============================================
// L2S — Modular Video Enhancer (FFmpeg + Optional AI Backends)
// =============================================

import { spawnSync, spawn } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_BIN_DIR = path.resolve(__dirname, "..", "bin");
const IS_WINDOWS = process.platform === "win32";

function resolveBinCommand(cmd) {
  const exe = IS_WINDOWS && !cmd.endsWith(".exe") ? `${cmd}.exe` : cmd;
  const localPath = path.join(LOCAL_BIN_DIR, exe);
  if (fs.existsSync(localPath)) return localPath;
  return cmd;
}

function commandExists(cmd, args = ["-version"]) {
  try {
    const resolved = resolveBinCommand(cmd);
    const res = spawnSync(resolved, args, {
      timeout: 4000,
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
    });
    return res.status === 0 || (res.stdout || res.stderr || "").length > 0;
  } catch {
    return false;
  }
}

function detectNvidiaGPU() {
  try {
    const res = spawnSync(
      "nvidia-smi",
      ["--query-gpu=name,memory.total", "--format=csv,noheader,nounits"],
      { timeout: 4000, encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"], windowsHide: true }
    );
    if (res.status !== 0 || !res.stdout) return null;
    const firstLine = res.stdout.trim().split("\n")[0];
    if (!firstLine) return null;
    const [name, vramStr] = firstLine.split(",").map((s) => s.trim());
    return {
      name: name || "NVIDIA GPU",
      vramMB: Number(vramStr) || 0,
    };
  } catch {
    return null;
  }
}

/**
 * Detect hardware GPU and available enhancement backends.
 */
export function detectEnhancerCapabilities() {
  const gpu = detectNvidiaGPU();
  const ffmpeg = commandExists("ffmpeg", ["-version"]);
  const realesrgan = commandExists("realesrgan-ncnn-vulkan", ["-h"]);
  const rife = commandExists("rife-ncnn-vulkan", ["-h"]);

  let gfpgan = false;
  try {
    const py = IS_WINDOWS ? "python" : "python3";
    const res = spawnSync(py, ["-c", "import gfpgan"], {
      timeout: 3000,
      stdio: ["ignore", "pipe", "pipe"],
      windowsHide: true,
    });
    gfpgan = res.status === 0;
  } catch {
    gfpgan = false;
  }

  return {
    ffmpeg,
    gpu,
    backends: {
      ffmpeg,
      realesrgan,
      rife,
      gfpgan,
    },
    limits: {
      maxRecommendedResolution: gpu && gpu.vramMB >= 6000 ? "4k" : "1080p",
      recommendedTileSize: gpu && gpu.vramMB > 0 && gpu.vramMB < 6000 ? 256 : 512,
    },
  };
}

/**
 * Build FFmpeg video filter segments for enhancement (denoise, sharpen, color, FPS).
 */
export function buildEnhancementFilters(enhanceCfg = {}, baseFilters = {}) {
  const filters = [];

  const denoise = Math.min(1, Math.max(0, Number(enhanceCfg.denoise) || 0));
  if (denoise > 0) {
    const luma = (denoise * 6).toFixed(2);
    const chroma = (denoise * 4).toFixed(2);
    filters.push(`hqdn3d=${luma}:${chroma}:4:3`);
  }

  const bright = (Number(baseFilters.brightness) || 0) + (Number(baseFilters.exposure) || 0);
  const contrast = Number(baseFilters.contrast ?? 1.0);
  const saturation = Number(baseFilters.saturation ?? 1.0);
  filters.push(`eq=brightness=${bright}:contrast=${contrast}:saturation=${saturation}`);

  const sharpen = Math.min(2, Math.max(0, Number(baseFilters.sharpen || 0) + Number(enhanceCfg.sharpen || 0)));
  if (sharpen > 0) {
    filters.push(`unsharp=5:5:${sharpen.toFixed(2)}:5:5:0.0`);
  }

  const targetFps = Number(enhanceCfg.targetFps || 0);
  if (targetFps === 60) {
    if (enhanceCfg.frameInterp) {
      filters.push("minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1");
    } else {
      filters.push("fps=60");
    }
  } else if (targetFps === 30) {
    filters.push("fps=30");
  }

  return filters;
}

/**
 * Run optional external AI upscaler (Real-ESRGAN) on a rendered clip while preserving audio sync.
 * Falls back gracefully if backend is unavailable.
 */
export async function runOptionalAIUpscale(inputVideo, outputVideo, options = {}) {
  const caps = detectEnhancerCapabilities();
  if (!caps.backends.realesrgan) {
    throw new Error("realesrgan-ncnn-vulkan is not installed on PATH; using FFmpeg scaling fallback.");
  }

  const workDir = path.join(path.dirname(outputVideo), `.enhance_${Date.now()}`);
  const inFrames = path.join(workDir, "in");
  const outFrames = path.join(workDir, "out");
  fs.mkdirSync(inFrames, { recursive: true });
  fs.mkdirSync(outFrames, { recursive: true });

  const scale = Number(options.scale) === 4 ? 4 : 2;
  const tileSize = caps.limits.recommendedTileSize;

  try {
    // Extract frames with exact timestamps
    await runCmd("ffmpeg", ["-i", inputVideo, "-qscale:v", "2", path.join(inFrames, "frame_%06d.png"), "-y"]);

    // Run Real-ESRGAN
    await runCmd(resolveBinCommand("realesrgan-ncnn-vulkan"), [
      "-i", inFrames,
      "-o", outFrames,
      "-s", String(scale),
      "-t", String(tileSize),
      "-n", "realesrgan-x4plus",
    ]);

    // Re-encode enhanced frames + copy original audio stream to preserve A/V sync
    await runCmd("ffmpeg", [
      "-i", path.join(outFrames, "frame_%06d.png"),
      "-i", inputVideo,
      "-map", "0:v:0",
      "-map", "1:a?",
      "-c:v", "libx264",
      "-preset", "fast",
      "-crf", "18",
      "-pix_fmt", "yuv420p",
      "-c:a", "copy",
      "-shortest",
      "-y",
      outputVideo,
    ]);
  } finally {
    try {
      fs.rmSync(workDir, { recursive: true, force: true });
    } catch {}
  }
}

function runCmd(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { windowsHide: true });
    let stderr = "";
    child.stderr?.on("data", (d) => (stderr += d.toString()));
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(`${cmd} exited with ${code}: ${stderr.slice(-400)}`));
      resolve();
    });
    child.on("error", (err) => reject(err));
  });
}
