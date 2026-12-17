import type { CategorySlug, Compatibility, SkillDefinition, SkillFile, SkillLevel } from "@/content/types";

export type SkillSource = "official" | "community";

export interface Skill extends SkillDefinition {
  /** Catalogue number (1-based), stable for official skills. */
  no: number;
  source: SkillSource;
  author: { name: string; id?: string };
}

/** Lightweight shape safe to ship to the client (no body / file contents). */
export interface SkillSummary {
  no: number;
  slug: string;
  title: string;
  category: CategorySlug;
  tagline: string;
  tools: string[];
  tags: string[];
  level: SkillLevel;
  compatibility: Compatibility[];
  publishedAt: string;
  featured: boolean;
  source: SkillSource;
  author: string;
  fileCount: number;
  wordCount: number;
}

export type { SkillFile, SkillLevel, CategorySlug, Compatibility };

export function toSummary(s: Skill): SkillSummary {
  return {
    no: s.no,
    slug: s.slug,
    title: s.title,
    category: s.category,
    tagline: s.tagline,
    tools: s.tools,
    tags: s.tags,
    level: s.level,
    compatibility: s.compatibility,
    publishedAt: s.publishedAt,
    featured: !!s.featured,
    source: s.source,
    author: s.author.name,
    fileCount: 1 + (s.files?.length ?? 0),
    wordCount: s.body.split(/\s+/).filter(Boolean).length,
  };
}
