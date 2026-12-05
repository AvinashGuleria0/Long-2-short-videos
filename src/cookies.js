// =============================================
// L2S — YouTube Cookies & JS Runtime Helpers
// =============================================

import fs from "fs";
import path from "path";
import os from "os";
import { spawnSync } from "child_process";

const YOUTUBE_AUTH_COOKIE_NAMES = new Set([
  "SAPISID",
  "__Secure-1PSID",
  "__Secure-3PSID",
  "__Secure-1PAPISID",
  "__Secure-3PAPISID",
  "SID",
  "HSID",
  "SSID",
  "LOGIN_INFO",
]);

let cachedJsRuntimeArgs = null;

/**
 * Detect an installed JS runtime supported by yt-dlp (deno, node, bun).
 * yt-dlp 2026+ only enables deno by default; passing --js-runtimes node/bun
 * restores YouTube EJS challenge solving and HD/4K format extraction.
 */
export function getJsRuntimeArgs() {
  if (cachedJsRuntimeArgs !== null) return cachedJsRuntimeArgs;

  const runtimes = [
    { name: "deno", cmd: "deno" },
    { name: "node", cmd: "node" },
    { name: "bun", cmd: "bun" },
  ];

  for (const rt of runtimes) {
    try {
      const check = spawnSync(rt.cmd, ["--version"], {
        timeout: 3000,
        encoding: "utf-8",
        stdio: ["ignore", "pipe", "pipe"],
        windowsHide: true,
      });
      if (check.status === 0) {
        // deno is enabled by default in yt-dlp, but passing --js-runtimes + --remote-components ejs:github
        // ensures yt-dlp downloads and runs the EJS challenge solver script for node/bun/deno.
        cachedJsRuntimeArgs = ["--js-runtimes", rt.name, "--remote-components", "ejs:github"];
        return cachedJsRuntimeArgs;
      }
    } catch (e) { /* try next */ }
  }

  cachedJsRuntimeArgs = [];
  return cachedJsRuntimeArgs;
}

export function getMasterCookiesPath() {
  return path.resolve("cookies.txt");
}

/**
 * Parse a Netscape cookie line into fields if valid, otherwise null.
 */
function parseNetscapeLine(line) {
  const trimmed = line.trim();
  if (!trimmed || (trimmed.startsWith("#") && !trimmed.startsWith("#HttpOnly_"))) {
    return null;
  }
  const cleanLine = trimmed.startsWith("#HttpOnly_")
    ? trimmed.slice("#HttpOnly_".length)
    : trimmed;
  const parts = cleanLine.split("\t");
  if (parts.length < 7) return null;
  const [domain, , , , , name] = parts;
  if (!domain || !name) return null;
  return { domain, name, raw: trimmed };
}

/**
 * Convert JSON cookie array (from Cookie-Editor, EditThisCookie, DevTools, etc.)
 * or Netscape cookies.txt text into normalized Netscape HTTP Cookie File format.
 */
export function parseAndConvertCookies(inputText) {
  if (!inputText || typeof inputText !== "string") {
    throw new Error("Cookie input is empty.");
  }

  const trimmed = inputText.trim();
  if (!trimmed) {
    throw new Error("Cookie input is empty.");
  }

  const lines = ["# Netscape HTTP Cookie File", "# Converted by L2S"];
  let count = 0;
  let hasYoutubeAuth = false;

  // 1. Try JSON format first if it looks like JSON
  if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch (e) {
      throw new Error(`Invalid JSON cookie format: ${e.message}`);
    }

    const cookieArray = Array.isArray(parsed)
      ? parsed
      : Array.isArray(parsed?.cookies)
        ? parsed.cookies
        : null;

    if (!cookieArray) {
      throw new Error("JSON must be an array of cookies (or an object with a 'cookies' array).");
    }

    for (const c of cookieArray) {
      if (!c || !c.name || c.value === undefined || !c.domain) continue;

      const domain = String(c.domain).trim();
      const includeSubdomains = c.hostOnly === true
        ? "FALSE"
        : (domain.startsWith(".") ? "TRUE" : "FALSE");
      const cookiePath = c.path ? String(c.path) : "/";
      const secure = c.secure ? "TRUE" : "FALSE";

      let rawExp = c.expirationDate ?? c.expires ?? c.expiry ?? 0;
      let expires = 0;
      if (typeof rawExp === "number" && Number.isFinite(rawExp) && rawExp > 0) {
        // Handle millisecond timestamps if provided
        expires = rawExp > 1e12 ? Math.floor(rawExp / 1000) : Math.floor(rawExp);
      }

      const name = String(c.name).replace(/[\r\n\t]/g, "");
      const value = String(c.value).replace(/[\r\n\t]/g, "");

      lines.push(`${domain}\t${includeSubdomains}\t${cookiePath}\t${secure}\t${expires}\t${name}\t${value}`);
      count++;
      if (YOUTUBE_AUTH_COOKIE_NAMES.has(name)) {
        hasYoutubeAuth = true;
      }
    }

    if (count === 0) {
      throw new Error("No valid cookies found in the JSON array.");
    }

    return { netscapeText: lines.join("\n") + "\n", count, hasYoutubeAuth };
  }

  // 2. Otherwise treat as Netscape HTTP Cookie File text
  for (const line of trimmed.split(/\r?\n/)) {
    const parsed = parseNetscapeLine(line);
    if (!parsed) continue;
    lines.push(parsed.raw);
    count++;
    if (YOUTUBE_AUTH_COOKIE_NAMES.has(parsed.name)) {
      hasYoutubeAuth = true;
    }
  }

  if (count === 0) {
    throw new Error("Could not find any valid JSON or Netscape cookie entries.");
  }

  return { netscapeText: lines.join("\n") + "\n", count, hasYoutubeAuth };
}

/**
 * Inspect cookies.txt and return non-sensitive status metadata.
 */
export function getCookieStatus(cookiePath = getMasterCookiesPath()) {
  if (!fs.existsSync(cookiePath)) {
    return { configured: false, count: 0, hasYoutubeAuth: false };
  }

  try {
    const content = fs.readFileSync(cookiePath, "utf-8");
    let count = 0;
    let hasYoutubeAuth = false;
    for (const line of content.split(/\r?\n/)) {
      const parsed = parseNetscapeLine(line);
      if (!parsed) continue;
      count++;
      if (YOUTUBE_AUTH_COOKIE_NAMES.has(parsed.name)) {
        hasYoutubeAuth = true;
      }
    }
    return {
      configured: count > 0,
      count,
      hasYoutubeAuth,
    };
  } catch (e) {
    return { configured: false, count: 0, hasYoutubeAuth: false };
  }
}

/**
 * Copy cookies.txt to a temporary file so yt-dlp does not overwrite the master file.
 */
export function createTempCookieCopy(sourcePath = getMasterCookiesPath()) {
  const status = getCookieStatus(sourcePath);
  if (!status.configured) return null;

  const tempPath = path.join(
    os.tmpdir(),
    `l2s-cookies-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.txt`
  );
  fs.copyFileSync(sourcePath, tempPath);
  return tempPath;
}

export function cleanupTempCookieCopy(tempPath) {
  if (!tempPath) return;
  try {
    if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
  } catch (e) { /* ignore cleanup error */ }
}
