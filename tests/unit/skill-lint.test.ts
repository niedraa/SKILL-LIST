import { describe, expect, it } from "vitest";
import { canSubmit, lintSkill, parseSkillMd, qualityScore, slugify, type DraftInput } from "@/lib/skill-lint";

const good: DraftInput = {
  slug: "shopify-page-auditor",
  title: "Shopify Page Auditor",
  category: "ecommerce",
  tagline: "Find conversion leaks on product pages.",
  description: "Audits Shopify product pages for conversion issues and returns a prioritized fix list. Use when the user asks to review a product page.",
  tools: ["Shopify"],
  tags: ["shopify", "cro", "audit"],
  level: "intermediate",
  examplePrompts: ["Audit my product page", "Why is my PDP not converting?"],
  outcomes: ["Fix list", "Copy rewrites", "Test ideas"],
  body: "# Auditor\n\n## Workflow\n1. Read the page\n2. Score it\n\n## Output format\n" + "Detailed instructions. ".repeat(140),
  files: [{ path: "templates/report.md", content: "# Report" }],
};

describe("lintSkill", () => {
  it("accepts a well-formed skill", () => {
    const issues = lintSkill(good);
    expect(canSubmit(issues)).toBe(true);
    expect(qualityScore(good, issues)).toBeGreaterThanOrEqual(90);
  });
  it("rejects bad slugs and reserved words", () => {
    expect(canSubmit(lintSkill({ ...good, slug: "Bad Slug" }))).toBe(false);
    expect(lintSkill({ ...good, slug: "my-claude-helper" }).some((i) => i.message.includes("reserved"))).toBe(true);
  });
  it("requires description length and forbids angle brackets", () => {
    expect(canSubmit(lintSkill({ ...good, description: "too short" }))).toBe(false);
    expect(canSubmit(lintSkill({ ...good, description: good.description + " <script>" }))).toBe(false);
  });
  it("warns when description lacks a trigger", () => {
    const issues = lintSkill({ ...good, description: "Audits Shopify product pages for conversion issues and returns a prioritized fix list for the owner." });
    expect(issues.some((i) => i.field === "description" && i.severity === "warning")).toBe(true);
  });
  it("rejects short bodies and frontmatter in body", () => {
    expect(canSubmit(lintSkill({ ...good, body: "short" }))).toBe(false);
    expect(lintSkill({ ...good, body: "---\nname: x\n---\n" + good.body }).some((i) => i.message.includes("frontmatter"))).toBe(true);
  });
  it("detects secrets", () => {
    const issues = lintSkill({ ...good, files: [{ path: "a.py", content: "KEY='sk-ant-abcdefghijklmnopqrstuvwxyz123'" }] });
    expect(issues.some((i) => i.field === "general" && i.severity === "error")).toBe(true);
  });
  it("rejects unsafe file paths and duplicates", () => {
    expect(canSubmit(lintSkill({ ...good, files: [{ path: "../etc/passwd", content: "x" }] }))).toBe(false);
    expect(canSubmit(lintSkill({ ...good, files: [{ path: "SKILL.md", content: "x" }] }))).toBe(false);
    expect(canSubmit(lintSkill({ ...good, files: [good.files[0], good.files[0]] }))).toBe(false);
  });
});

describe("slugify", () => {
  it("creates kebab-case", () => {
    expect(slugify("  Créer un Livre KDP!! ")).toBe("creer-un-livre-kdp");
  });
});

describe("parseSkillMd", () => {
  it("parses frontmatter", () => {
    const r = parseSkillMd('---\nname: my-skill\ndescription: "Does things. Use when \\"asked\\"."\n---\n\n# Body\nText');
    expect(r).toEqual({ name: "my-skill", description: 'Does things. Use when "asked".', body: "# Body\nText" });
  });
  it("returns body when no frontmatter", () => {
    expect(parseSkillMd("# Hello")).toEqual({ body: "# Hello" });
  });
});
