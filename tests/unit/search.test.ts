import { describe, expect, it } from "vitest";
import { filterSkills, filtersToParams, paramsToFilters, scoreSkill, defaultFilters, normalize } from "@/lib/search";
import type { SkillSummary } from "@/lib/skill-types";

const mk = (p: Partial<SkillSummary>): SkillSummary => ({
  no: 1,
  slug: "x",
  title: "X",
  category: "seo",
  tagline: "",
  tools: [],
  tags: [],
  level: "beginner",
  compatibility: ["claude-code"],
  publishedAt: "2026-01-01",
  featured: false,
  source: "official",
  author: "Yoda Skills Studio",
  fileCount: 1,
  wordCount: 100,
  ...p,
});

const skills = [
  mk({ slug: "technical-seo-audit", title: "Technical SEO Audit", tags: ["seo", "audit"], tools: ["Screaming Frog"], publishedAt: "2026-02-01" }),
  mk({ slug: "blender-product-render", title: "Blender Product Render", category: "blender-3d", tags: ["3d", "render"], tools: ["Blender"], level: "advanced", featured: true, publishedAt: "2026-05-01" }),
  mk({ slug: "x-thread-writer", title: "X Thread Writer", category: "social-media", tags: ["x", "threads"], tools: ["X"], level: "intermediate", publishedAt: "2026-09-01", source: "community" }),
];

describe("normalize", () => {
  it("strips accents and punctuation", () => {
    expect(normalize("Référencement  SEO!")).toBe("referencement  seo");
  });
});

describe("scoreSkill", () => {
  it("matches title words strongest", () => {
    expect(scoreSkill(skills[0], "seo audit")).toBeGreaterThan(scoreSkill(skills[1], "seo audit"));
  });
  it("requires every token to match", () => {
    expect(scoreSkill(skills[0], "seo unicorn")).toBe(0);
  });
  it("supports synonyms (twitter → x)", () => {
    expect(scoreSkill(skills[2], "twitter")).toBeGreaterThan(0);
  });
  it("tolerates one typo on long words", () => {
    expect(scoreSkill(skills[1], "blendr")).toBeGreaterThan(0);
    expect(scoreSkill(skills[1], "blxxdr")).toBe(0);
    expect(scoreSkill(skills[1], "rendr")).toBeGreaterThan(0);
  });
  it("returns 1 for empty query", () => {
    expect(scoreSkill(skills[0], "  ")).toBe(1);
  });
});

describe("filterSkills", () => {
  it("filters by category, level, tool and source", () => {
    expect(filterSkills(skills, { ...defaultFilters, categories: ["blender-3d"] }).map((s) => s.slug)).toEqual(["blender-product-render"]);
    expect(filterSkills(skills, { ...defaultFilters, levels: ["intermediate"] }).map((s) => s.slug)).toEqual(["x-thread-writer"]);
    expect(filterSkills(skills, { ...defaultFilters, tools: ["Screaming Frog"] })).toHaveLength(1);
    expect(filterSkills(skills, { ...defaultFilters, source: "community" })).toHaveLength(1);
  });
  it("sorts by newest and A→Z", () => {
    expect(filterSkills(skills, { ...defaultFilters, sort: "newest" })[0].slug).toBe("x-thread-writer");
    expect(filterSkills(skills, { ...defaultFilters, sort: "az" })[0].slug).toBe("blender-product-render");
  });
  it("puts featured first by default", () => {
    expect(filterSkills(skills, defaultFilters)[0].featured).toBe(true);
  });
  it("sorts by popularity using stats", () => {
    const stats = { "technical-seo-audit": { sales: 10, downloads: 4, rating: 4.5, reviews: 2 } };
    expect(filterSkills(skills, { ...defaultFilters, sort: "popular" }, stats)[0].slug).toBe("technical-seo-audit");
  });
});

describe("URL params round-trip", () => {
  it("serializes and parses filters", () => {
    const f = { ...defaultFilters, q: "seo", categories: ["seo" as const, "aeo-geo" as const], tools: ["Blender"], levels: ["advanced" as const], source: "official" as const, sort: "newest" as const };
    expect(paramsToFilters(filtersToParams(f))).toEqual(f);
  });
  it("ignores invalid values", () => {
    const f = paramsToFilters(new URLSearchParams("sort=hack&level=god,beginner&source=evil"));
    expect(f.sort).toBe("relevance");
    expect(f.levels).toEqual(["beginner"]);
    expect(f.source).toBe("all");
  });
});
