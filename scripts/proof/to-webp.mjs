#!/usr/bin/env node
// Convert/downscale an image to a web-ready WebP for a proof exhibit.
//   node scripts/proof/to-webp.mjs <in.(png|jpg|webp)> <out.webp> [--max 1600] [--quality 80]
// Prints "<width>x<height> <KB>" so you can copy the dimensions into proof.json.
import sharp from "sharp";
const [, , input, output, ...rest] = process.argv;
if (!input || !output) {
  console.error("usage: to-webp.mjs <in> <out.webp> [--max 1600] [--quality 80]");
  process.exit(2);
}
const opt = (k, d) => {
  const i = rest.indexOf(k);
  return i >= 0 ? Number(rest[i + 1]) : d;
};
const max = opt("--max", 1600);
let quality = opt("--quality", 80);
const LIMIT = 200 * 1024;
let info;
for (;;) {
  info = await sharp(input).resize({ width: max, height: max, fit: "inside", withoutEnlargement: true }).webp({ quality, effort: 6 }).toFile(output);
  if (info.size <= LIMIT || quality <= 50) break;
  quality -= 8;
}
console.log(`${info.width}x${info.height} ${Math.round(info.size / 1024)}KB q${quality}`);
if (info.size > LIMIT) console.error("still over 200 KB — use a smaller --max");
