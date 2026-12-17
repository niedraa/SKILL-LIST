/**
 * Splits the official catalogue into:
 *  - src/content/generated/catalog.json — metadata + free preview (bundled with the app, committed)
 *  - public/_skill-content/<slug>.json  — full SKILL.md body + files (paid content, git-ignored,
 *    never publicly reachable: blocked by a redirect in next.config and `run_worker_first` on Workers)
 * Runs automatically before `next build` (npm "prebuild"). Usage: npx tsx scripts/export-content.ts [--check]
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { officialSkills } from "../src/content/skills";

const root = process.cwd();
const metaPath = join(root, "src/content/generated/catalog.json");
const contentDir = join(root, "public/_skill-content");

// Index bundled with the server: metadata only. Previews are computed when pages are prerendered.
const meta = officialSkills.map(({ body, files, ...rest }) => {
  return {
    ...rest,
    words: body.split(/\s+/).filter(Boolean).length,
    bodyLength: body.length,
    filePaths: (files ?? []).map((f) => f.path),
  };
});
const json = JSON.stringify(meta) + "\n";

if (process.argv.includes("--check")) {
  const current = readFileSync(metaPath, "utf8");
  if (current !== json) {
    console.error("✗ src/content/generated/catalog.json is out of date — run `npx tsx scripts/export-content.ts`");
    process.exit(1);
  }
  console.log("✓ generated catalogue is up to date");
  process.exit(0);
}

mkdirSync(join(root, "src/content/generated"), { recursive: true });
writeFileSync(metaPath, json);
rmSync(contentDir, { recursive: true, force: true });
mkdirSync(contentDir, { recursive: true });
for (const s of officialSkills) writeFileSync(join(contentDir, `${s.slug}.json`), JSON.stringify({ body: s.body, files: s.files ?? [] }));
console.log(`✓ exported ${officialSkills.length} skills (catalog ${(json.length / 1024).toFixed(0)} KB)`);
