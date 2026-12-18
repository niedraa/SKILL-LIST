/**
 * Validates every public/proof/<slug>/proof.json and writes the compact index bundled with the app
 * (src/content/generated/proof-index.json).
 *
 *   tsx scripts/export-proofs.ts            validate all + write index
 *   tsx scripts/export-proofs.ts --check    validate only (exit 1 on any error)
 *   tsx scripts/export-proofs.ts slug-a …   validate only these skills (implies --check)
 *   --require-all                            fail if an official skill has no proof
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { officialSkills } from "../src/content/skills";
import type { ProofDoc, ProofItem, ProofSummary } from "../src/lib/proof-types";

const ROOT = process.cwd();
const PROOF_DIR = join(ROOT, "public", "proof");
const OUT = join(ROOT, "src", "content", "generated", "proof-index.json");
const CARDS = join(ROOT, "public", "proof-cards");

const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith("--"));
const check = args.includes("--check") || only.length > 0;
const requireAll = args.includes("--require-all");
/** Skip (warn about) invalid or unfinished proofs instead of failing — for local work while proofs are being produced. */
const partial = args.includes("--partial");

const MAX_IMAGE_BYTES = 220 * 1024;
const MAX_SKILL_BYTES = 700 * 1024;
const MAX_JSON_BYTES = 70 * 1024;
const LIMITS = { headline: 90, summary: 280, input: 200, title: 70, caption: 240, statLabel: 28, statValue: 18, terminalLines: 90, fileLines: 160 };

const SECRET = /(sk_(live|test)_[A-Za-z0-9]{8,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,}|xox[bap]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY|npg_[A-Za-z0-9]{8,})/;
const FILLER = /lorem ipsum|\[insert [a-z ]+\]/i;
const EMAIL = /[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}/g;
/** RFC 2606 / 6761 reserved names only: example.*, *.example, *.test, *.invalid, *.localhost. */
const OK_EMAIL_DOMAIN = /@(example\.(com|org|net)|([a-z0-9-]+\.)*(example|test|invalid|localhost))$/i;
/** This machine's own paths (container paths such as /root/.npm inside a Dockerfile are fine). */
const PRIVATE_PATH = /\/tmp\/claude-|\/home\/user\/|\/root\/\.(ccr|claude|cache\/ms-playwright)/;

const bySlug = new Map(officialSkills.map((s) => [s.slug, s]));
const errors: string[] = [];
const warnings: string[] = [];
const index: Record<string, ProofSummary> = {};

function err(slug: string, msg: string) {
  errors.push(`${slug}: ${msg}`);
}

function checkText(slug: string, where: string, value: unknown, max?: number, required = true) {
  if (value === undefined || value === null || value === "") {
    if (required) err(slug, `${where} is empty`);
    return;
  }
  if (typeof value !== "string") return err(slug, `${where} must be a string`);
  if (max && value.length > max) err(slug, `${where} is ${value.length} chars (max ${max})`);
  scan(slug, where, value);
}

function scan(slug: string, where: string, value: string) {
  if (SECRET.test(value)) err(slug, `${where} looks like it contains a secret`);
  if (FILLER.test(value)) err(slug, `${where} contains filler/placeholder text`);
  if (PRIVATE_PATH.test(value)) err(slug, `${where} leaks a local machine path (use relative paths like ./out/)`);
  for (const m of value.match(EMAIL) ?? []) if (!OK_EMAIL_DOMAIN.test(m) && !/\.(png|jpe?g|webp|svg)$/i.test(m)) err(slug, `${where} contains a non-example email (${m})`);
}

async function checkItem(slug: string, dir: string, it: ProofItem, i: number): Promise<number> {
  const at = `items[${i}]`;
  checkText(slug, `${at}.title`, it.title, LIMITS.title);
  checkText(slug, `${at}.caption`, it.caption, LIMITS.caption, false);
  switch (it.kind) {
    case "terminal": {
      if (it.role !== "run") err(slug, `${at} terminal role must be "run"`);
      checkText(slug, `${at}.command`, it.command, 400);
      checkText(slug, `${at}.output`, it.output);
      if (it.output && it.output.split("\n").length > LIMITS.terminalLines) err(slug, `${at}.output has more than ${LIMITS.terminalLines} lines — elide the middle with "… (N lines omitted)"`);
      return 0;
    }
    case "file": {
      if (it.role !== "input" && it.role !== "output") err(slug, `${at} file role must be input|output`);
      checkText(slug, `${at}.filename`, it.filename, 120);
      checkText(slug, `${at}.lang`, it.lang, 20);
      checkText(slug, `${at}.content`, it.content);
      if (it.content && it.content.split("\n").length > LIMITS.fileLines) err(slug, `${at}.content has more than ${LIMITS.fileLines} lines — excerpt it and set elided: true`);
      return 0;
    }
    case "compare": {
      checkText(slug, `${at}.lang`, it.lang, 20);
      checkText(slug, `${at}.before.label`, it.before?.label, 40);
      checkText(slug, `${at}.after.label`, it.after?.label, 40);
      checkText(slug, `${at}.before.content`, it.before?.content);
      checkText(slug, `${at}.after.content`, it.after?.content);
      return 0;
    }
    case "image": {
      if (it.role !== "input" && it.role !== "output") err(slug, `${at} image role must be input|output`);
      checkText(slug, `${at}.alt`, it.alt, 240);
      const prefix = `/proof/${slug}/`;
      if (!it.src?.startsWith(prefix)) {
        err(slug, `${at}.src must start with ${prefix}`);
        return 0;
      }
      const file = join(dir, it.src.slice(prefix.length));
      if (!existsSync(file)) {
        err(slug, `${at}.src ${it.src} does not exist`);
        return 0;
      }
      const bytes = statSync(file).size;
      if (!/\.(webp|png|jpe?g)$/i.test(file)) err(slug, `${at}.src must be .webp, .png or .jpg`);
      if (bytes > MAX_IMAGE_BYTES) err(slug, `${at}.src is ${Math.round(bytes / 1024)} KB (max ${MAX_IMAGE_BYTES / 1024} KB) — run scripts/proof/to-webp.mjs`);
      const meta = await sharp(file).metadata();
      if (meta.width !== it.width || meta.height !== it.height) err(slug, `${at} declares ${it.width}×${it.height} but the file is ${meta.width}×${meta.height}`);
      if ((meta.width ?? 0) > 2000 || (meta.height ?? 0) > 2000) err(slug, `${at} is larger than 2000px — downscale it`);
      if ((meta.width ?? 0) < 400) warnings.push(`${slug}: ${at} is only ${meta.width}px wide`);
      return bytes;
    }
    default:
      err(slug, `${at} has unknown kind ${(it as { kind: string }).kind}`);
      return 0;
  }
}

/** First meaningful lines of a deliverable, lightly de-marked-down, for the generated cover. */
function excerptLines(text: string, lang: string): string[] {
  const md = /^(markdown|md)$/i.test(lang);
  const out: string[] = [];
  for (let line of text.split("\n")) {
    if (md) line = line.replace(/^#{1,6}\s+/, "").replace(/\*\*|__|`/g, "").replace(/^\s*[-*]\s+/, "• ").replace(/^\|/, "").replace(/\|$/, "").replace(/\s*\|\s*/g, "  ");
    if (/^\s*[-|: ]+\s*$/.test(line) || /^-{3,}$/.test(line.trim())) continue;
    line = line.replace(/\t/g, "  ").trimEnd();
    if (!line.trim()) continue;
    out.push(line.length > 46 ? line.slice(0, 45) + "…" : line);
    if (out.length === 7) break;
  }
  return out;
}

async function main() {
  const dirs = existsSync(PROOF_DIR) ? readdirSync(PROOF_DIR).filter((d) => statSync(join(PROOF_DIR, d)).isDirectory()) : [];
  const targets = only.length ? only : dirs;

  for (const slug of targets) {
    const dir = join(PROOF_DIR, slug);
    const file = join(dir, "proof.json");
    if (!bySlug.has(slug)) {
      err(slug, "no official skill with this slug");
      continue;
    }
    if (!existsSync(file)) {
      err(slug, "missing proof.json");
      continue;
    }
    const raw = readFileSync(file, "utf8");
    if (raw.length > MAX_JSON_BYTES) err(slug, `proof.json is ${Math.round(raw.length / 1024)} KB (max ${MAX_JSON_BYTES / 1024} KB)`);
    let doc: ProofDoc;
    try {
      doc = JSON.parse(raw) as ProofDoc;
    } catch (e) {
      err(slug, `proof.json is not valid JSON (${(e as Error).message})`);
      continue;
    }
    const before = errors.length;
    if (doc.slug !== slug) err(slug, `slug field is "${doc.slug}"`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(doc.verifiedAt ?? "") || Number.isNaN(Date.parse(doc.verifiedAt))) err(slug, "verifiedAt must be YYYY-MM-DD");
    checkText(slug, "headline", doc.headline, LIMITS.headline);
    checkText(slug, "summary", doc.summary, LIMITS.summary);
    checkText(slug, "environment", doc.environment, 140);
    checkText(slug, "input", doc.input, LIMITS.input);
    checkText(slug, "limitations", doc.limitations, 400, false);
    if (!["script", "claude", "script+claude"].includes(doc.method)) err(slug, `method must be script | claude | script+claude`);
    const skill = bySlug.get(slug)!;
    const hasScripts = (skill.files ?? []).some((f) => /\.(py|mjs|js|ts|sh|gs)$/.test(f.path) && /^scripts\//.test(f.path));
    if (hasScripts && doc.method === "claude") warnings.push(`${slug}: bundles scripts but method is "claude" — run at least one script`);
    if (!Array.isArray(doc.stats) || doc.stats.length > 4) err(slug, "stats must be an array of 0–4 entries");
    (doc.stats ?? []).forEach((s, i) => {
      checkText(slug, `stats[${i}].label`, s.label, LIMITS.statLabel);
      checkText(slug, `stats[${i}].value`, s.value, LIMITS.statValue);
    });
    if (!Array.isArray(doc.items) || doc.items.length < 3 || doc.items.length > 6) err(slug, "items must have 3–6 exhibits");
    const items = Array.isArray(doc.items) ? doc.items : [];
    if (!items.some((i) => i.role === "output")) err(slug, "needs at least one output exhibit");
    if ((doc.method === "script" || doc.method === "script+claude") && !items.some((i) => i.kind === "terminal")) err(slug, "method includes script but no terminal exhibit");
    const images = items.filter((i) => i.kind === "image").length;
    if (images > 3) err(slug, `${images} images (max 3)`);
    let bytes = raw.length;
    for (let i = 0; i < items.length; i++) bytes += await checkItem(slug, dir, items[i], i);
    if (bytes > MAX_SKILL_BYTES) err(slug, `proof is ${Math.round(bytes / 1024)} KB in total (max ${MAX_SKILL_BYTES / 1024} KB)`);
    if (doc.cover !== undefined && (doc.cover < 0 || doc.cover >= items.length)) err(slug, "cover index out of range");
    // stray files
    const referenced = new Set(items.filter((i): i is Extract<ProofItem, { kind: "image" }> => i.kind === "image").map((i) => i.src.split("/").pop()));
    for (const f of readdirSync(dir)) if (f !== "proof.json" && !referenced.has(f)) err(slug, `stray file ${f} (delete it or reference it)`);

    if (errors.length === before) {
      const thumb = items.find((i): i is Extract<ProofItem, { kind: "image" }> => i.kind === "image");
      const outFile = [...items].reverse().find((i): i is Extract<ProofItem, { kind: "file" }> => i.kind === "file" && i.role === "output");
      const outImg = [...items].reverse().find((i): i is Extract<ProofItem, { kind: "image" }> => i.kind === "image" && i.role === "output");
      const output = outFile?.filename.split("/").pop() ?? outImg?.src.split("/").pop();
      const coverItem = doc.cover !== undefined ? items[doc.cover] : undefined;
      const coverImg = coverItem?.kind === "image" ? coverItem : thumb;
      const term = items.find((i): i is Extract<ProofItem, { kind: "terminal" }> => i.kind === "terminal");
      const excerpt = outFile
        ? { kind: "file" as const, label: outFile.filename.split("/").pop()!, lines: excerptLines(outFile.content, outFile.lang) }
        : term
          ? { kind: "terminal" as const, label: term.command.split(/\s+/).slice(0, 3).join(" "), lines: excerptLines(term.output, "text") }
          : undefined;
      index[slug] = {
        headline: doc.headline,
        method: doc.method,
        verifiedAt: doc.verifiedAt,
        exhibits: items.length,
        ...(doc.stats?.[0] ? { stat: doc.stats[0] } : {}),
        ...(output ? { output } : {}),
        // Text excerpt only feeds document-style covers, i.e. when there is no image to show.
        ...(!coverImg && excerpt && excerpt.lines.length ? { excerpt } : {}),
        ...(coverImg ? { thumb: { src: coverImg.src, width: coverImg.width, height: coverImg.height, alt: coverImg.alt.length > 140 ? coverImg.alt.slice(0, 139) + "…" : coverImg.alt } } : {}),
      };
    }
  }

  if (requireAll && !only.length) for (const s of officialSkills) if (!dirs.includes(s.slug)) err(s.slug, "has no proof");

  for (const w of warnings) console.warn(`  ! ${w}`);
  if (errors.length && partial) {
    console.warn(`  ! skipped ${new Set(errors.map((e) => e.split(":")[0])).size} skill(s) with errors (--partial)`);
    errors.length = 0;
  }
  if (errors.length) {
    for (const e of errors) console.error(`  ✗ ${e}`);
    console.error(`\n${errors.length} proof error(s)`);
    process.exit(1);
  }
  const n = Object.keys(index).length;
  if (check) {
    console.log(`✓ ${n} proof(s) valid`);
    return;
  }
  // Card previews: small, top-anchored crops so the marketplace grid stays light (≈15–25 KB each).
  mkdirSync(CARDS, { recursive: true });
  for (const [slug, p] of Object.entries(index)) {
    if (!p.thumb) continue;
    const src = join(ROOT, "public", p.thumb.src);
    const out = join(CARDS, `${slug}.webp`);
    if (!existsSync(out) || statSync(out).mtimeMs < statSync(src).mtimeMs) {
      await sharp(src).resize(720, 450, { fit: "cover", position: "top" }).webp({ quality: 74, effort: 5 }).toFile(out);
    }
    p.card = `/proof-cards/${slug}.webp`;
  }
  // Framed covers + 5 s preview videos rendered from the proof (scripts/make-covers.ts), when present.
  for (const [slug, p] of Object.entries(index)) {
    if (existsSync(join(ROOT, "public", "covers", `${slug}.webp`))) p.card = `/covers/${slug}.webp`;
    if (existsSync(join(ROOT, "public", "covers", `${slug}.mp4`))) p.video = `/covers/${slug}.mp4`;
  }
  const ordered = Object.fromEntries(officialSkills.filter((s) => index[s.slug]).map((s) => [s.slug, index[s.slug]]));
  writeFileSync(OUT, JSON.stringify(ordered) + "\n");
  console.log(`✓ ${n}/${officialSkills.length} skills have a verified proof · index ${Math.round(JSON.stringify(ordered).length / 1024)} KB`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
