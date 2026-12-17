/**
 * Validates skill content files. Usage:
 *   npx tsx scripts/validate-content.ts            # all categories
 *   npx tsx scripts/validate-content.ts seo blender-3d
 */
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { SkillDefinition } from "../src/content/types";
import { categories } from "../src/content/categories";

const dir = join(process.cwd(), "src/content/skills");
const only = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && !f.startsWith("index") && (only.length === 0 || only.includes(f.replace(/\.ts$/, ""))));

const errors: string[] = [];
const seen = new Map<string, string>();
const catSlugs = new Set(categories.map((c) => c.slug));
let total = 0;

async function main() {
for (const f of files) {
  const mod = await import(pathToFileURL(join(dir, f)).href);
  const list: SkillDefinition[] = mod.default;
  if (!Array.isArray(list)) { errors.push(`${f}: default export must be an array`); continue; }
  for (const s of list) {
    total++;
    const where = `${f} › ${s.slug}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.slug) || s.slug.length > 64) errors.push(`${where}: slug must be kebab-case <= 64 chars`);
    if (/(^|-)(anthropic|claude)(-|$)/.test(s.slug)) errors.push(`${where}: slug cannot contain reserved words claude/anthropic`);
    if (seen.has(s.slug)) errors.push(`${where}: duplicate slug (also in ${seen.get(s.slug)})`);
    seen.set(s.slug, f);
    if (!catSlugs.has(s.category)) errors.push(`${where}: unknown category ${s.category}`);
    if (f.replace(/\.ts$/, "") !== s.category) errors.push(`${where}: category must match file name`);
    if (!s.title || s.title.length > 60) errors.push(`${where}: title required, <= 60 chars`);
    if (!s.tagline || s.tagline.length > 140) errors.push(`${where}: tagline required, <= 140 chars`);
    if (!s.description || s.description.length < 120 || s.description.length > 1024) errors.push(`${where}: description 120..1024 chars (is ${s.description?.length})`);
    if (/[<>]/.test(s.description)) errors.push(`${where}: description must not contain < or >`);
    if (!s.tools?.length) errors.push(`${where}: tools required`);
    if ((s.tags?.length ?? 0) < 3) errors.push(`${where}: >= 3 tags`);
    if (s.tags?.some((t) => t !== t.toLowerCase())) errors.push(`${where}: tags must be lowercase`);
    if (!["beginner", "intermediate", "advanced"].includes(s.level)) errors.push(`${where}: bad level`);
    if (!s.compatibility?.length) errors.push(`${where}: compatibility required`);
    if ((s.outcomes?.length ?? 0) < 3) errors.push(`${where}: >= 3 outcomes`);
    if ((s.examplePrompts?.length ?? 0) < 2) errors.push(`${where}: >= 2 examplePrompts`);
    if (!s.body || s.body.length < 2500) errors.push(`${where}: body must be >= 2500 chars (is ${s.body?.length})`);
    if (s.body?.startsWith("---")) errors.push(`${where}: body must NOT include frontmatter`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s.publishedAt ?? "")) errors.push(`${where}: publishedAt YYYY-MM-DD`);
    for (const file of s.files ?? []) {
      if (!file.path || file.path.startsWith("/") || file.path.includes("..")) errors.push(`${where}: bad file path ${file.path}`);
      if (!file.content?.trim()) errors.push(`${where}: empty file ${file.path}`);
    }
  }
}

}

main().then(() => {
if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n✗ ${errors.length} error(s) across ${total} skills`);
  process.exit(1);
}
console.log(`✓ ${total} skills valid across ${files.length} file(s)`);
});
