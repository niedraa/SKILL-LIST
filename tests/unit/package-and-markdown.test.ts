import { describe, expect, it } from "vitest";
import { strFromU8, unzipSync } from "fflate";
import { buildSkillMd, buildSkillZip, previewBody } from "@/lib/skill-package";
import { demoteHeadings, headings, renderMarkdown } from "@/lib/markdown";
import { parseSkillMd } from "@/lib/skill-lint";
import { safeNext } from "@/lib/safe-next";
import { rateLimit } from "@/lib/rate-limit";
import type { SkillDefinition } from "@/content/types";

const skill: SkillDefinition = {
  slug: "demo-skill",
  title: "Demo",
  category: "seo",
  tagline: "t",
  description: 'Does "quoted" things: yes. Use when asked.',
  tools: ["X"],
  tags: ["a", "b", "c"],
  level: "beginner",
  compatibility: ["claude-code"],
  outcomes: ["a", "b", "c"],
  examplePrompts: ["one", "two"],
  body: "# Demo\n\n## Workflow\n1. Go",
  files: [{ path: "scripts/run.py", content: "print('hi')" }],
  publishedAt: "2026-01-01",
};

describe("skill package", () => {
  it("builds valid frontmatter that round-trips", () => {
    const md = buildSkillMd(skill);
    expect(md.startsWith("---\nname: demo-skill\n")).toBe(true);
    const parsed = parseSkillMd(md);
    expect(parsed.name).toBe("demo-skill");
    expect(parsed.description).toBe(skill.description);
  });
  it("zips SKILL.md, README and files under the slug folder", () => {
    const files = unzipSync(buildSkillZip(skill, "https://example.com"));
    expect(Object.keys(files).sort()).toEqual(["demo-skill/README.md", "demo-skill/SKILL.md", "demo-skill/scripts/run.py"]);
    expect(strFromU8(files["demo-skill/scripts/run.py"])).toBe("print('hi')");
  });
  it("neutralizes path traversal in bundled files", () => {
    const files = unzipSync(buildSkillZip({ ...skill, files: [{ path: "../../evil.sh", content: "x" }] }, "https://e.com"));
    expect(Object.keys(files).every((k) => k.startsWith("demo-skill/") && !k.includes(".."))).toBe(true);
  });
  it("preview closes unterminated code fences", () => {
    const body = "# T\n\n" + "intro line\n".repeat(60) + "```py\n" + "x = 1\n".repeat(200) + "```\n## Next\nmore\n".repeat(5);
    const { preview, truncated } = previewBody(body);
    expect(truncated).toBe(true);
    expect((preview.match(/```/g) ?? []).length % 2).toBe(0);
  });
});

describe("markdown", () => {
  it("escapes raw HTML", () => {
    const html = renderMarkdown('<script>alert(1)</script>\n\n<img src=x onerror="alert(1)">');
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img src=x");
  });
  it("drops javascript: links but keeps safe ones", () => {
    expect(renderMarkdown("[x](javascript:alert(1))")).not.toContain("javascript:");
    expect(renderMarkdown("[x](https://a.com)")).toContain('href="https://a.com"');
    expect(renderMarkdown("[x](templates/a.md)")).toContain('href="templates/a.md"');
  });
  it("demotes headings outside code fences", () => {
    expect(demoteHeadings("# A\n```\n# keep\n```\n## B")).toBe("## A\n```\n# keep\n```\n### B");
    expect(renderMarkdown("# Title", { demote: true })).toContain("<h2");
  });
  it("extracts h2 headings outside code fences", () => {
    expect(headings("## A\n```\n## not\n```\n## B")).toEqual(["A", "B"]);
  });
});

describe("safeNext", () => {
  it("only allows relative paths", () => {
    expect(safeNext("/cart")).toBe("/cart");
    expect(safeNext("//evil.com")).toBe("/library");
    expect(safeNext("https://evil.com")).toBe("/library");
    expect(safeNext("/\\evil.com")).toBe("/library");
    expect(safeNext(null)).toBe("/library");
  });
});

describe("rateLimit", () => {
  it("blocks after the limit", () => {
    const key = `t-${Math.random()}`;
    for (let i = 0; i < 3; i++) expect(rateLimit(key, 3, 1000).ok).toBe(true);
    const r = rateLimit(key, 3, 1000);
    expect(r.ok).toBe(false);
    expect(r.retryAfter).toBeGreaterThan(0);
  });
});
