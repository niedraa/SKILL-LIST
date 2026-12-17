import { describe, expect, it } from "vitest";
import { getOfficialSkills, getRelated, categoryCounts } from "@/lib/catalog";
import { categories } from "@/content/categories";
import { collections, resolveCollection } from "@/content/collections";
import { lintSkill, canSubmit } from "@/lib/skill-lint";
import { officialSkills } from "@/content/skills";
import { loadOfficialContent } from "@/lib/content-store";

const skills = getOfficialSkills();

describe("official catalog", () => {
  it("has at least 7 skills in every published category", () => {
    const counts = categoryCounts(skills);
    const published = categories.filter((c) => (counts[c.slug] ?? 0) > 0);
    expect(published.length).toBeGreaterThanOrEqual(18);
    for (const c of published) expect(counts[c.slug], c.slug).toBeGreaterThanOrEqual(7);
  });
  it("has unique slugs", () => {
    expect(new Set(skills.map((s) => s.slug)).size).toBe(skills.length);
  });
  it("every official skill passes the Workshop linter", () => {
    for (const s of officialSkills) {
      const issues = lintSkill({ ...s, level: s.level, files: s.files ?? [] });
      expect(canSubmit(issues), `${s.slug}: ${issues.filter((i) => i.severity === "error").map((i) => i.message).join("; ")}`).toBe(true);
    }
  });
  it("the bundled index matches the source and holds no paid content", () => {
    expect(skills.map((s) => s.slug)).toEqual(officialSkills.map((s) => s.slug));
    for (const [i, s] of skills.entries()) {
      expect(s.words).toBeGreaterThan(100);
      expect(s.filePaths).toEqual((officialSkills[i].files ?? []).map((f) => f.path));
      expect(s as unknown as Record<string, unknown>).not.toHaveProperty("body");
      expect(s as unknown as Record<string, unknown>).not.toHaveProperty("preview");
    }
  });
  it("loads full content for downloads (and rejects unsafe slugs)", async () => {
    const c = await loadOfficialContent(officialSkills[0].slug);
    expect(c.body).toBe(officialSkills[0].body);
    await expect(loadOfficialContent("../etc/passwd")).rejects.toThrow();
  });
  it("at most 2 featured per category", () => {
    for (const c of categories) expect(skills.filter((s) => s.category === c.slug && s.featured).length, c.slug).toBeLessThanOrEqual(2);
  });
  it("related skills exclude the skill itself and prefer its category", () => {
    const r = getRelated(skills, skills[0], 4);
    expect(r).toHaveLength(4);
    expect(r.some((x) => x.slug === skills[0].slug)).toBe(false);
    expect(r[0].category).toBe(skills[0].category);
  });
  it("every collection resolves to distinct skills", () => {
    for (const c of collections) {
      const items = resolveCollection(c, skills);
      expect(items.length, c.slug).toBeGreaterThanOrEqual(Math.min(c.size, 7));
      expect(new Set(items.map((i) => i.slug)).size).toBe(items.length);
    }
  });
});
