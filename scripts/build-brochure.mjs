#!/usr/bin/env node
/**
 * Builds the two-page A4 brochure PDF from brochure/brochure.html.
 *   npm run brochure              → brochure/dist/hisaab-introduction.pdf (+ copy in public/)
 *   npm run brochure -- --preview → also writes page PNGs to brochure/dist/
 *
 * Uses your installed Google Chrome / Chromium. Set CHROME_PATH if it is not found.
 */
import { readFileSync, writeFileSync, existsSync, copyFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import QRCode from "qrcode";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dir = join(root, "brochure");
const dist = join(dir, "dist");
const cfg = JSON.parse(readFileSync(join(dir, "brochure.config.json"), "utf8"));
const isPh = (v) => !v || /\[.*\]/.test(v);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// Founder and LinkedIn lines are optional: leave founderName / linkedinLabel empty to hide them.
const person =
  (cfg.founderName ? `<dt>Founder</dt><dd>${esc(cfg.founderName)}</dd>` : "") +
  (cfg.linkedinLabel ? `<dt>LinkedIn</dt><dd>${esc(cfg.linkedinLabel)}</dd>` : "");

// Logo: inline the wordmark SVG so the PDF keeps it as crisp vectors.
const logo = readFileSync(join(root, "brand", "hisaab-wordmark.svg"), "utf8")
  .replace(/ width="[^"]*" height="[^"]*"/, ' class="logo"');

// QR: generated from websiteUrl once it is set; otherwise a clearly marked placeholder.
let qr = `<div class="qr ph">QR code<br>appears when<br>website URL<br>is set</div>`;
if (!isPh(cfg.websiteUrl)) {
  const svg = await QRCode.toString(cfg.websiteUrl, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0E1A2B", light: "#FFFFFF" } });
  qr = `<div class="qr">${svg}</div>`;
}

const html = readFileSync(join(dir, "brochure.html"), "utf8")
  .replaceAll("{{LOGO}}", logo)
  .replaceAll("{{YEAR}}", esc(cfg.year || new Date().getFullYear()))
  .replaceAll("{{WEBSITE_LABEL}}", esc(cfg.websiteLabel))
  .replaceAll("{{EMAIL}}", esc(cfg.email))
  .replaceAll("{{PERSON_BLOCK}}", person ? `<dl>${person}</dl>` : "")
  .replaceAll("{{PHONE_BLOCK}}", cfg.phone ? `<dt>Phone</dt><dd>${esc(cfg.phone)}</dd>` : "")
  .replaceAll("{{QR}}", qr);

const tmp = join(dir, ".rendered.html"); // lives beside brochure.html so fonts/ resolves
writeFileSync(tmp, html);

const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) {
  console.error("Chrome not found. Install Google Chrome or set CHROME_PATH=/path/to/chrome");
  process.exit(1);
}

const browser = await chromium.launch({ executablePath });
try {
  const page = await browser.newPage();
  await page.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  mkdirSync(dist, { recursive: true });
  const out = join(dist, "hisaab-introduction.pdf");
  await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
  copyFileSync(out, join(root, "public", "hisaab-introduction.pdf"));
  console.log("✓ PDF written:", out, "(and copied to public/)");

  if (process.argv.includes("--preview")) {
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.emulateMedia({ media: "print" });
    const pages = await page.$$(".page");
    for (let i = 0; i < pages.length; i++) {
      await pages[i].screenshot({ path: join(dist, `page-${i + 1}.png`), scale: "device" });
    }
    console.log(`✓ ${pages.length} preview PNGs written to brochure/dist/`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { force: true });
}
