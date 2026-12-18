/** Copies the non-English dictionaries to public/i18n so the browser fetches them as static files
 *  (keeps them out of the server/Worker bundle). */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const src = join(process.cwd(), "src/i18n/messages");
const out = join(process.cwd(), "public/i18n");
mkdirSync(out, { recursive: true });
let n = 0;
for (const f of readdirSync(src)) {
  if (!f.endsWith(".json") || f === "en.json") continue;
  writeFileSync(join(out, f), JSON.stringify(JSON.parse(readFileSync(join(src, f), "utf8"))));
  n++;
}
console.log(`i18n: ${n} dictionaries → public/i18n`);
