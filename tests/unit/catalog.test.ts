import { describe, expect, it } from "vitest";
import { getOfficialSkills, getRelated, categoryCounts } from "@/lib/catalog";
import { categories } from "@/content/categories";
import { collections, resolveCollection } from "@/content/collections";
import { lintSkill, canSubmit } from "@/lib/skill-lint";

const skills = getOfficialSkills();

describe("official catalog", () => {
  it("has 10 skills in every category", () => {
    const counts = categoryCounts(skills);
    for (const c of categories) expect(counts[c.slug], c.slug).toBe(10);
  });
  it("has unique slugs", () => {
    expect(new Set(skills.map((s) => s.slug)).size).toBe(skills.length);
  });
  it("every official skill passes the Workshop linter", () => {
    for (const s of skills) {
      const issues = lintSkill({ ...s, level: s.level, files: s.files ?? [] });
      expect(canSubmit(issues), `${s.slug}: ${issues.filter((i) => i.severity === "error").map((i) => i.message).join("; ")}`).toBe(true);
    }
  });
  it("exactly 2 featured per category", () => {
    for (const c of categories) expect(skills.filter((s) => s.category === c.slug && s.featured).length, c.slug).toBe(2);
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
