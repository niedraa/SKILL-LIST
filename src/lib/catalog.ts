import "server-only";
import { unstable_cache } from "next/cache";
import officialMeta from "@/content/generated/catalog.json";
import { categories } from "@/content/categories";
import type { CategorySlug } from "@/content/types";
import { toSummary, type Skill, type SkillContent, type SkillSummary } from "./skill-types";
import { loadOfficialContent } from "./content-store";
import { isWorkers } from "./runtime";
import { getProofSummary } from "./proof";

export const COMMUNITY_TAG = "community-skills";

type OfficialMeta = Omit<Skill, "no" | "source" | "author">;

/** Official catalogue index (metadata + free preview). Full bodies are loaded on demand. */
const official: Skill[] = (officialMeta as OfficialMeta[]).map((s, i) => ({ ...s, no: i + 1, source: "official", author: { name: "Yoda Skills Studio" } }));
const officialBySlug = new Map(official.map((s) => [s.slug, s]));

export function getOfficialSkills(): Skill[] {
  return official;
}

export function isOfficialSlug(slug: string) {
  return officialBySlug.has(slug);
}

type CommunitySkill = Skill & SkillContent;

/** Approved community skills from the Workshop (with their content). Never touches the DB during `next build`. */
// On Workers the incremental cache is read-only (static assets), so query directly (one fast HTTP query).
export const getCommunitySkills = isWorkers ? loadCommunitySkills : unstable_cache(loadCommunitySkills, [COMMUNITY_TAG], { tags: [COMMUNITY_TAG], revalidate: 60 });

async function loadCommunitySkills(): Promise<CommunitySkill[]> {
  if (process.env.NEXT_PHASE === "phase-production-build" || process.env.SKIP_DB_AT_BUILD === "true") return [];
  try {
    const { getDb, schema } = await import("./db");
    const { eq, desc } = await import("drizzle-orm");
    const db = await getDb();
    const rows = await db
      .select({ s: schema.workshopSkill, authorName: schema.user.name })
      .from(schema.workshopSkill)
      .innerJoin(schema.user, eq(schema.user.id, schema.workshopSkill.authorId))
      .where(eq(schema.workshopSkill.status, "approved"))
      .orderBy(desc(schema.workshopSkill.publishedAt));
    return rows.map(({ s, authorName }, i) => {
      return {
        no: official.length + rows.length - i,
        slug: s.slug,
        title: s.title,
        category: s.category as CategorySlug,
        tagline: s.tagline,
        description: s.description,
        tools: s.tools,
        tags: s.tags,
        level: s.level,
        compatibility: ["claude-code", "claude-ai", "claude-api"],
        outcomes: s.outcomes,
        examplePrompts: s.examplePrompts,
        publishedAt: (s.publishedAt ?? s.updatedAt).toISOString().slice(0, 10),
        featured: false,
        source: "community",
        author: { name: authorName, id: s.authorId },
        words: s.body.split(/\s+/).filter(Boolean).length,
        bodyLength: s.body.length,
        filePaths: s.files.map((f) => f.path),
        body: s.body,
        files: s.files,
      };
    });
  } catch (e) {
    console.error("[catalog] community skills unavailable", e);
    return [];
  }
}

export async function getAllSkills(): Promise<Skill[]> {
  const community = await getCommunitySkills();
  return [...official, ...community.filter((c) => !officialBySlug.has(c.slug))];
}

/** Card-ready summary, with the verified-run digest for official skills. */
export function summarize(s: Skill): SkillSummary {
  return toSummary(s, s.source === "official" ? getProofSummary(s.slug) : undefined);
}

export async function getAllSummaries(): Promise<SkillSummary[]> {
  return (await getAllSkills()).map(summarize);
}

export async function getSkill(slug: string): Promise<Skill | null> {
  const o = officialBySlug.get(slug);
  if (o) return o;
  return (await getCommunitySkills()).find((s) => s.slug === slug) ?? null;
}

/** Full SKILL.md body + bundled files — only for owners (downloads). */
export async function getSkillContent(skill: Skill): Promise<SkillContent> {
  if (skill.source === "official") return loadOfficialContent(skill.slug);
  const c = (await getCommunitySkills()).find((s) => s.slug === skill.slug);
  return { body: c?.body ?? "", files: c?.files ?? [] };
}

export function getSkillsByCategory(skills: Skill[], category: CategorySlug) {
  return skills.filter((s) => s.category === category);
}

/** Related skills: same category first, then shared tags/tools. */
export function getRelated(skills: Skill[], skill: Skill, n = 4): Skill[] {
  const tagSet = new Set([...skill.tags, ...skill.tools.map((t) => t.toLowerCase())]);
  return skills
    .filter((s) => s.slug !== skill.slug)
    .map((s) => {
      let score = s.category === skill.category ? 5 : 0;
      for (const t of [...s.tags, ...s.tools.map((x) => x.toLowerCase())]) if (tagSet.has(t)) score += 2;
      if (s.featured) score += 0.5;
      return { s, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.s);
}

export function getAllTools(skills: { tools: string[] }[]) {
  const counts = new Map<string, number>();
  for (const s of skills) for (const t of s.tools) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name, count]) => ({ name, count }));
}

export function categoryCounts(skills: { category: CategorySlug }[]) {
  const counts = Object.fromEntries(categories.map((c) => [c.slug, 0])) as Record<CategorySlug, number>;
  for (const s of skills) counts[s.category] = (counts[s.category] ?? 0) + 1;
  return counts;
}
