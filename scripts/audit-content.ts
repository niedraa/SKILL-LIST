/**
 * Quality audit of the official skills: structure, referenced files, and bundled code that must
 * compile. Usage: npx tsx scripts/audit-content.ts [--json out.json]
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { officialSkills } from "../src/content/skills";

type Row = { slug: string; category: string; chars: number; files: number; missing: string[]; issues: string[] };
const rows: Row[] = [];
const work = mkdtempSync(join(tmpdir(), "skill-audit-"));

const has = (body: string, re: RegExp) => re.test(body);
for (const s of officialSkills) {
  const issues: string[] = [];
  const b = s.body;
  if (!has(b, /^##\s+(When to use|Use when|When)/im)) issues.push("no 'When to use' section");
  if (!has(b, /^##\s+.*(Workflow|Process|Steps|Procedure|Method)/im)) issues.push("no workflow section");
  if (!has(b, /^##\s+.*(Output|Deliverable|Format|Template|Report)/im)) issues.push("no output-format section");
  if (!has(b, /^##\s+.*(Checklist|Quality|QA|Verify|Validation)/im)) issues.push("no quality checklist");
  if (!has(b, /^##\s+.*(Pitfall|Mistake|Avoid|Anti-pattern|Don't)/im)) issues.push("no pitfalls section");
  if (b.length < 4000) issues.push(`short body (${b.length})`);
  // files referenced in the body must be bundled
  const refs = new Set([...b.matchAll(/\b((?:scripts|templates|references|assets|examples)\/[\w./-]+\.\w+)/g)].map((m) => m[1]));
  const bundled = new Set((s.files ?? []).map((f) => f.path));
  const missing = [...refs].filter((r) => !bundled.has(r));
  // compile bundled code
  for (const f of s.files ?? []) {
    const p = join(work, s.slug, f.path);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, f.content);
    try {
      if (f.path.endsWith(".py")) execFileSync("python3", ["-m", "py_compile", p], { stdio: "pipe" });
      else if (/\.(m?js|cjs)$/.test(f.path)) execFileSync("node", ["--check", p], { stdio: "pipe" });
      else if (f.path.endsWith(".sh")) execFileSync("bash", ["-n", p], { stdio: "pipe" });
      else if (f.path.endsWith(".json")) JSON.parse(f.content);
    } catch (e) {
      issues.push(`does not compile: ${f.path} — ${String((e as { stderr?: Buffer }).stderr ?? e).split("\n").filter(Boolean).slice(-1)[0]?.slice(0, 120)}`);
    }
  }
  rows.push({ slug: s.slug, category: s.category, chars: b.length, files: s.files?.length ?? 0, missing, issues });
}

const flagged = rows.filter((r) => r.issues.length || r.missing.length);
for (const r of flagged) console.log(`${r.category}/${r.slug}: ${[...r.issues, ...r.missing.map((m) => `references missing file ${m}`)].join("; ")}`);
console.log(`\n${rows.length} skills · ${flagged.length} flagged · ${rows.filter((r) => r.files).length} with bundled files · median ${rows.map((r) => r.chars).sort((a, b) => a - b)[90]} chars`);
const out = process.argv.indexOf("--json");
if (out > 0) writeFileSync(process.argv[out + 1], JSON.stringify(rows, null, 2));
