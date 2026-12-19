/**
 * Brand assets from one mark: app/icon.svg (favicon), app/apple-icon.png (180×180) and public/og.png
 * (1200×630 share image, using two real skill covers). Run: npx tsx scripts/make-brand.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";

const ROOT = process.cwd();
/** Y = branching skill tree; the green node = a skill that has been tested. */
export const MARK = (tile = "#0b0b0c", ink = "#ffffff") =>
  `<rect width="32" height="32" rx="9" fill="${tile}"/><path d="M9.5 9 L16 17 L22.5 9 M16 17 V24" stroke="${ink}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="22.5" cy="9" r="2.6" fill="#34d399"/>`;

const font = join(ROOT, "node_modules/next/dist/next-devtools/server/font/geist-latin.woff2");
const b64 = (f: string) => readFileSync(f).toString("base64");
const cover = (slug: string) => `data:image/webp;base64,${b64(join(ROOT, "public/covers", `${slug}.webp`))}`;

async function main() {
  writeFileSync(join(ROOT, "src/app/icon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${MARK()}</svg>\n`);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
  // Apple icon: full-bleed square (iOS rounds the corners itself).
  await page.setContent(`<body style="margin:0"><svg width="180" height="180" viewBox="3 3 26 26">${MARK().replace('rx="9"', 'rx="0"')}</svg></body>`);
  await page.screenshot({ path: join(ROOT, "src/app/apple-icon.png") });

  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`<!doctype html><html><head><style>
    @font-face{font-family:Geist;src:url(data:font/woff2;base64,${b64(font)}) format("woff2");font-weight:100 900}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;background:#fafafa;font-family:Geist,Inter,sans-serif;color:#0b0b0c;position:relative;overflow:hidden;-webkit-font-smoothing:antialiased}
    .l{position:absolute;left:72px;top:72px;width:560px}
    .brand{display:flex;align-items:center;gap:16px;font-size:34px;font-weight:600;letter-spacing:-.03em}
    h1{margin-top:70px;font-size:72px;line-height:1;font-weight:600;letter-spacing:-.045em}
    h1 span{color:#a1a1a6}
    p{margin-top:26px;font-size:27px;line-height:1.35;color:#6e6e73;letter-spacing:-.01em}
    .foot{position:absolute;left:72px;bottom:64px;font-size:22px;color:#6e6e73}
    .foot b{color:#0b0b0c;font-weight:600}
    .r{position:absolute;right:-40px;top:70px;width:560px}
    .r img{display:block;width:520px;border-radius:22px;box-shadow:0 30px 60px -28px rgba(15,15,20,.45);border:1px solid #e8e8ea}
    .r img+img{margin:-150px 0 0 80px}
  </style></head><body>
    <div class="l">
      <div class="brand"><svg width="56" height="56" viewBox="0 0 32 32">${MARK()}</svg>Yoda Skills</div>
      <h1><span>AI skills that</span><br>show their work.</h1>
      <p>Expert skills for Claude, ChatGPT, Gemini, Cursor &amp; every AI — each tested on a real task.</p>
    </div>
    <div class="foot"><b>yodaskills.com</b> · from €2.99 · All-access €9.99/mo</div>
    <div class="r"><img src="${cover("technical-seo-audit-pro")}"><img src="${cover("linkedin-post-carousel-studio")}"></div>
  </body></html>`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(ROOT, "public/og.png") });
  await browser.close();
  console.log("brand: icon.svg, apple-icon.png, og.png");
}

void main();
