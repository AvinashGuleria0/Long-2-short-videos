// =============================================
// L2S — Font Library, Validation & Render Cache
// =============================================

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, "..");

export const FONTS_DIR = path.join(rootDir, "assets", "fonts");
export const CUSTOM_FONTS_DIR = path.join(FONTS_DIR, "custom");
export const CACHE_FONTS_DIR = path.join(FONTS_DIR, "cache");

export const MAX_FONT_BYTES = 15 * 1024 * 1024; // 15 MB

export const CURATED_FONTS = [
  // Bold & Viral
  { family: "Montserrat", category: "Bold & Viral", weights: "400;700;900" },
  { family: "Anton", category: "Bold & Viral", weights: "400" },
  { family: "Bebas Neue", category: "Bold & Viral", weights: "400" },
  { family: "Poppins", category: "Bold & Viral", weights: "400;700;900" },
  { family: "Oswald", category: "Bold & Viral", weights: "400;700" },
  { family: "Bangers", category: "Bold & Viral", weights: "400" },
  { family: "Rubik", category: "Bold & Viral", weights: "400;700;900" },
  { family: "Black Ops One", category: "Bold & Viral", weights: "400" },
  { family: "Righteous", category: "Bold & Viral", weights: "400" },
  // Modern Sans
  { family: "Inter", category: "Modern Sans", weights: "400;700;900" },
  { family: "DM Sans", category: "Modern Sans", weights: "400;700;900" },
  { family: "Plus Jakarta Sans", category: "Modern Sans", weights: "400;700;800" },
  { family: "Space Grotesk", category: "Modern Sans", weights: "400;700" },
  { family: "Outfit", category: "Modern Sans", weights: "400;700;900" },
  { family: "Manrope", category: "Modern Sans", weights: "400;700;800" },
  { family: "Sora", category: "Modern Sans", weights: "400;700;800" },
  { family: "Urbanist", category: "Modern Sans", weights: "400;700;900" },
  { family: "Work Sans", category: "Modern Sans", weights: "400;700;900" },
  // Condensed
  { family: "Barlow Condensed", category: "Condensed", weights: "400;700;900" },
  { family: "Roboto Condensed", category: "Condensed", weights: "400;700;900" },
  { family: "Fjalla One", category: "Condensed", weights: "400" },
  { family: "Antonio", category: "Condensed", weights: "400;700" },
  { family: "Yanone Kaffeesatz", category: "Condensed", weights: "400;700" },
  // Display & Gaming
  { family: "Orbitron", category: "Display & Gaming", weights: "400;700;900" },
  { family: "Russo One", category: "Display & Gaming", weights: "400" },
  { family: "Chakra Petch", category: "Display & Gaming", weights: "400;700" },
  { family: "Audiowide", category: "Display & Gaming", weights: "400" },
  { family: "Bungee", category: "Display & Gaming", weights: "400" },
  { family: "Syne", category: "Display & Gaming", weights: "400;700;800" },
  { family: "Press Start 2P", category: "Display & Gaming", weights: "400" },
  // Serif & Cinematic
  { family: "Playfair Display", category: "Serif & Cinematic", weights: "400;700;900" },
  { family: "Cinzel", category: "Serif & Cinematic", weights: "400;700;900" },
  { family: "Cormorant Garamond", category: "Serif & Cinematic", weights: "400;700" },
  { family: "Lora", category: "Serif & Cinematic", weights: "400;700" },
  { family: "Merriweather", category: "Serif & Cinematic", weights: "400;700;900" },
  { family: "DM Serif Display", category: "Serif & Cinematic", weights: "400" },
  // Handwritten & Script
  { family: "Caveat", category: "Handwritten & Script", weights: "400;700" },
  { family: "Permanent Marker", category: "Handwritten & Script", weights: "400" },
  { family: "Pacifico", category: "Handwritten & Script", weights: "400" },
  { family: "Shadows Into Light", category: "Handwritten & Script", weights: "400" },
  { family: "Dancing Script", category: "Handwritten & Script", weights: "400;700" },
  { family: "Satisfy", category: "Handwritten & Script", weights: "400" },
];

export function ensureFontDirs() {
  fs.mkdirSync(CUSTOM_FONTS_DIR, { recursive: true });
  fs.mkdirSync(CACHE_FONTS_DIR, { recursive: true });
}

export function sanitizeFontFilename(fileName) {
  const base = path.basename(String(fileName || ""));
  return base.replace(/[^a-zA-Z0-9._-]/g, "_");
}

/**
 * Validate uploaded TTF/OTF font buffer by extension, size, and magic bytes.
 */
export function validateFontBuffer(buffer, fileName) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) {
    return { valid: false, error: "Invalid or empty font file." };
  }
  if (buffer.length > MAX_FONT_BYTES) {
    return { valid: false, error: "Font file exceeds 15 MB limit." };
  }
  const ext = path.extname(String(fileName || "")).toLowerCase();
  if (ext !== ".ttf" && ext !== ".otf") {
    return { valid: false, error: "Only .ttf and .otf font files are supported." };
  }

  const b0 = buffer[0];
  const b1 = buffer[1];
  const b2 = buffer[2];
  const b3 = buffer[3];
  const tag = buffer.slice(0, 4).toString("ascii");

  const isTTF = (b0 === 0x00 && b1 === 0x01 && b2 === 0x00 && b3 === 0x00) || tag === "true";
  const isOTF = tag === "OTTO";

  if (!isTTF && !isOTF) {
    return { valid: false, error: "File header is not a valid TTF or OTF font." };
  }

  return { valid: true, ext };
}

export function saveCustomFont(fileName, buffer) {
  ensureFontDirs();
  const validation = validateFontBuffer(buffer, fileName);
  if (!validation.valid) {
    throw new Error(validation.error);
  }
  const safeName = sanitizeFontFilename(fileName);
  const destPath = path.join(CUSTOM_FONTS_DIR, safeName);
  fs.writeFileSync(destPath, buffer);
  const family = path.basename(safeName, validation.ext).replace(/[_-]+/g, " ").trim();
  return {
    family,
    fileName: safeName,
    url: `/fonts/custom/${encodeURIComponent(safeName)}`,
    category: "Custom Uploaded",
  };
}

export function listCustomFonts() {
  ensureFontDirs();
  if (!fs.existsSync(CUSTOM_FONTS_DIR)) return [];
  return fs
    .readdirSync(CUSTOM_FONTS_DIR)
    .filter((f) => /\.(ttf|otf)$/i.test(f))
    .map((f) => {
      const ext = path.extname(f);
      return {
        family: path.basename(f, ext).replace(/[_-]+/g, " ").trim(),
        fileName: f,
        url: `/fonts/custom/${encodeURIComponent(f)}`,
        category: "Custom Uploaded",
      };
    });
}

export function getAllFonts() {
  return {
    curated: CURATED_FONTS,
    custom: listCustomFonts(),
  };
}

/**
 * Ensure a font family is available locally for FFmpeg libass (:fontsdir=).
 * Downloads Google Font TTF into assets/fonts/cache/ if not already cached.
 */
export async function ensureFontForRender(fontFamily) {
  ensureFontDirs();
  const cleanFamily = String(fontFamily || "Arial Black").trim();

  // Check if it's a custom uploaded font
  const customMatch = listCustomFonts().find(
    (f) => f.family.toLowerCase() === cleanFamily.toLowerCase()
  );
  if (customMatch) {
    return { fontName: customMatch.family, fontsDir: CUSTOM_FONTS_DIR };
  }

  // Check if already cached in CACHE_FONTS_DIR
  const safeCacheName = cleanFamily.replace(/[^a-zA-Z0-9_-]/g, "_") + ".ttf";
  const cachedPath = path.join(CACHE_FONTS_DIR, safeCacheName);
  if (fs.existsSync(cachedPath)) {
    return { fontName: cleanFamily, fontsDir: CACHE_FONTS_DIR };
  }

  // Try fetching TTF from Google Fonts CSS API (non-woff2 UA returns .ttf URLs)
  const curated = CURATED_FONTS.find(
    (f) => f.family.toLowerCase() === cleanFamily.toLowerCase()
  );
  if (curated) {
    try {
      const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(curated.family)}:wght@700&display=swap`;
      const cssRes = await fetch(cssUrl, {
        headers: { "User-Agent": "Mozilla/4.0 (compatible; MSIE 8.0; Windows NT 6.1)" },
      });
      if (cssRes.ok) {
        const cssText = await cssRes.text();
        const match = cssText.match(/url\((https:\/\/[^)]+\.ttf)\)/i);
        if (match && match[1]) {
          const fontRes = await fetch(match[1]);
          if (fontRes.ok) {
            const buf = Buffer.from(await fontRes.arrayBuffer());
            fs.writeFileSync(cachedPath, buf);
            return { fontName: curated.family, fontsDir: CACHE_FONTS_DIR };
          }
        }
      }
    } catch (err) {
      console.warn(`[Fonts] Could not cache Google Font "${cleanFamily}": ${err.message}`);
    }
  }

  return { fontName: cleanFamily, fontsDir: null };
}
