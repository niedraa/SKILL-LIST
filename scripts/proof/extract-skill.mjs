#!/usr/bin/env node
// Unpack an official skill (SKILL.md + bundled files) into a folder so you can run it.
// Requires `npx tsx scripts/export-content.ts` to have run (public/_skill-content/<slug>.json).
//   node scripts/proof/extract-skill.mjs <slug> <dest-dir>
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
const [, , slug, dest] = process.argv;
if (!slug || !dest) {
  console.error("usage: extract-skill.mjs <slug> <dest>");
  process.exit(2);
}
const { body, files } = JSON.parse(readFileSync(join("public/_skill-content", `${slug}.json`), "utf8"));
mkdirSync(dest, { recursive: true });
writeFileSync(join(dest, "SKILL.md"), body);
for (const f of files) {
  const p = join(dest, f.path);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, f.content);
  if (/\.(sh|py|mjs)$/.test(f.path)) chmodSync(p, 0o755);
}
console.log(`${slug}: SKILL.md + ${files.length} files → ${dest}`);
