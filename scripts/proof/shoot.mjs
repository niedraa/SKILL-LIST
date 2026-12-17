#!/usr/bin/env node
// Screenshot an HTML file or URL into a WebP proof exhibit (headless Chromium via Playwright).
//   node scripts/proof/shoot.mjs <file.html|http://…> <out.webp> [--w 1280] [--h 800] [--full] [--selector "#app"] [--dark] [--wait 500]
import { chromium } from "playwright";
import sharp from "sharp";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const [, , target, output, ...rest] = process.argv;
if (!target || !output) {
  console.error("usage: shoot.mjs <file.html|url> <out.webp> [--w 1280] [--h 800] [--full] [--selector css] [--dark] [--wait ms]");
  process.exit(2);
}
const val = (k, d) => {
  const i = rest.indexOf(k);
  return i >= 0 ? rest[i + 1] : d;
};
const url = /^https?:\/\//.test(target) ? target : pathToFileURL(resolve(target)).href;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(val("--w", 1280)), height: Number(val("--h", 800)) }, deviceScaleFactor: 1, colorScheme: rest.includes("--dark") ? "dark" : "light" });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(Number(val("--wait", 300)));
const sel = val("--selector", "");
const png = sel ? await page.locator(sel).first().screenshot() : await page.screenshot({ fullPage: rest.includes("--full") });
await browser.close();
let q = 80;
let info;
for (;;) {
  info = await sharp(png).resize({ width: 1600, height: 2000, fit: "inside", withoutEnlargement: true }).webp({ quality: q, effort: 6 }).toFile(output);
  if (info.size <= 200 * 1024 || q <= 50) break;
  q -= 8;
}
console.log(`${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
