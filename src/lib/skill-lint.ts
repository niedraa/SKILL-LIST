import { categories } from "@/content/categories";

export interface DraftInput {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  tools: string[];
  tags: string[];
  level: string;
  examplePrompts: string[];
  outcomes: string[];
  body: string;
  files: { path: string; content: string }[];
}

export type LintSeverity = "error" | "warning" | "tip";
export interface LintIssue {
  field: keyof DraftInput | "general";
  severity: LintSeverity;
  message: string;
}

const SECRET_PATTERNS: [RegExp, string][] = [
  [/sk-(?:ant-|proj-|live_|test_)?[A-Za-z0-9_-]{20,}/, "an API key (sk-…)"],
  [/AKIA[0-9A-Z]{16}/, "an AWS access key"],
  [/ghp_[A-Za-z0-9]{30,}/, "a GitHub token"],
  [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, "a private key"],
  [/xox[baprs]-[A-Za-z0-9-]{10,}/, "a Slack token"],
];

export const LIMITS = {
  slugMax: 64,
  titleMax: 60,
  taglineMax: 140,
  descriptionMin: 50,
  descriptionMax: 1024,
  bodyMin: 600,
  bodyRecommended: 2500,
  bodyMax: 60_000,
  filesMax: 20,
  fileMax: 100_000,
} as const;

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, LIMITS.slugMax);
}

export function lintSkill(d: DraftInput): LintIssue[] {
  const issues: LintIssue[] = [];
  const add = (field: LintIssue["field"], severity: LintSeverity, message: string) => issues.push({ field, severity, message });

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug)) add("slug", "error", "Name must be lowercase letters, digits and single hyphens (kebab-case).");
  if (d.slug.length > LIMITS.slugMax) add("slug", "error", `Name must be ${LIMITS.slugMax} characters or fewer.`);
  if (/(^|-)(anthropic|claude)(-|$)/.test(d.slug)) add("slug", "error", 'Name cannot contain the reserved words "anthropic" or "claude".');

  if (d.title.trim().length < 3) add("title", "error", "Add a title (at least 3 characters).");
  if (d.title.length > LIMITS.titleMax) add("title", "error", `Title must be ${LIMITS.titleMax} characters or fewer.`);

  if (!categories.some((c) => c.slug === d.category)) add("category", "error", "Pick a category.");
  if (!["beginner", "intermediate", "advanced"].includes(d.level)) add("level", "error", "Pick a level.");

  if (!d.tagline.trim()) add("tagline", "warning", "A one-line tagline helps your skill stand out in search results.");
  if (d.tagline.length > LIMITS.taglineMax) add("tagline", "error", `Tagline must be ${LIMITS.taglineMax} characters or fewer.`);

  const desc = d.description.trim();
  if (desc.length < LIMITS.descriptionMin) add("description", "error", `Description must be at least ${LIMITS.descriptionMin} characters — Claude uses it to decide when to load your skill.`);
  if (desc.length > LIMITS.descriptionMax) add("description", "error", `Description must be ${LIMITS.descriptionMax} characters or fewer.`);
  if (/[<>]/.test(desc)) add("description", "error", "Description cannot contain < or > characters.");
  if (desc && !/\b(use (it )?when|use this|when the user|trigger)/i.test(desc))
    add("description", "warning", 'Say WHEN to use the skill (e.g. "Use when the user asks to…") so Claude triggers it reliably.');

  const body = d.body.trim();
  if (body.startsWith("---")) add("body", "error", "Don't include YAML frontmatter in the body — it is generated from the fields above.");
  if (body.length < LIMITS.bodyMin) add("body", "error", `Instructions are too short (${body.length}/${LIMITS.bodyMin} characters minimum).`);
  else if (body.length < LIMITS.bodyRecommended) add("body", "warning", `Top-selling skills have ${LIMITS.bodyRecommended}+ characters of instructions.`);
  if (body.length > LIMITS.bodyMax) add("body", "error", `Instructions must be under ${LIMITS.bodyMax.toLocaleString("en")} characters — move reference material into files.`);
  if (body && !/^#{1,3}\s/m.test(body)) add("body", "warning", "Structure the instructions with markdown headings (## Workflow, ## Output format…).");
  if (body && !/^\s*(\d+\.|-|\*)\s/m.test(body)) add("body", "tip", "Numbered steps and checklists make skills far more reliable.");
  if (body && !/output|format|template|deliverable/i.test(body)) add("body", "tip", "Describe the exact output format Claude should produce.");

  if (d.tags.length < 3) add("tags", "warning", "Add at least 3 tags to improve discoverability.");
  if (d.tags.length > 10) add("tags", "error", "Use 10 tags or fewer.");
  if (!d.tools.length) add("tools", "tip", "List the tools or products this skill works with (e.g. Blender, Figma).");
  if (d.examplePrompts.filter((p) => p.trim()).length < 2) add("examplePrompts", "warning", "Add at least 2 example prompts so buyers know how to use it.");
  if (d.outcomes.filter((p) => p.trim()).length < 3) add("outcomes", "warning", "List at least 3 concrete outcomes buyers get.");

  if (d.files.length > LIMITS.filesMax) add("files", "error", `At most ${LIMITS.filesMax} supporting files.`);
  const paths = new Set<string>();
  for (const f of d.files) {
    if (!f.path.trim() || f.path.startsWith("/") || f.path.includes("..") || /[\\:*?"<>|]/.test(f.path))
      add("files", "error", `Invalid file path "${f.path}". Use relative paths like scripts/run.py.`);
    if (/^skill\.md$/i.test(f.path)) add("files", "error", "SKILL.md is generated automatically — remove it from files.");
    if (paths.has(f.path)) add("files", "error", `Duplicate file path "${f.path}".`);
    paths.add(f.path);
    if (f.content.length > LIMITS.fileMax) add("files", "error", `"${f.path}" exceeds ${LIMITS.fileMax / 1000}KB.`);
    if (!f.content.trim()) add("files", "warning", `"${f.path}" is empty.`);
  }

  const everything = [body, desc, ...d.files.map((f) => f.content)].join("\n");
  for (const [re, label] of SECRET_PATTERNS) if (re.test(everything)) add("general", "error", `Looks like your skill contains ${label}. Remove secrets before publishing.`);

  return issues;
}

/** 0–100 quality score shown in the Workshop editor. */
export function qualityScore(d: DraftInput, issues = lintSkill(d)): number {
  let score = 100;
  for (const i of issues) score -= i.severity === "error" ? 18 : i.severity === "warning" ? 7 : 2;
  if (d.body.length > 5000) score += 4;
  if (d.files.length) score += 3;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function canSubmit(issues: LintIssue[]) {
  return !issues.some((i) => i.severity === "error");
}

/** Parses an uploaded SKILL.md into name/description/body. */
export function parseSkillMd(md: string): { name?: string; description?: string; body: string } {
  const m = md.replace(/^\uFEFF/, "").match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!m) return { body: md.trim() };
  const fm = m[1];
  const get = (key: string) => {
    const line = fm.match(new RegExp(`^${key}:\\s*(.*)$`, "m"))?.[1]?.trim();
    if (!line) return undefined;
    if ((line.startsWith('"') && line.endsWith('"')) || (line.startsWith("'") && line.endsWith("'")))
      return line.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    return line;
  };
  return { name: get("name"), description: get("description"), body: m[2].trim() };
}
