import type { CategorySlug, Compatibility, SkillDefinition, SkillFile, SkillLevel } from "@/content/types";
import type { ProofSummary } from "./proof-types";

export type SkillSource = "official" | "community";

/** Listing/meta view of a skill. The full SKILL.md body and files are loaded on demand (getSkillContent). */
export interface Skill extends Omit<SkillDefinition, "body" | "files"> {
  /** Catalogue number (1-based), stable for official skills. */
  no: number;
  source: SkillSource;
  author: { name: string; id?: string };
  words: number;
  bodyLength: number;
  filePaths: string[];
}

export interface SkillContent {
  body: string;
  files: SkillFile[];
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
  trending?: boolean;
  source: SkillSource;
  author: string;
  fileCount: number;
  wordCount: number;
  /** Verified-run summary (official skills with a proof). */
  proof?: ProofSummary;
}

export type { SkillFile, SkillLevel, CategorySlug, Compatibility };

export function toSummary(s: Skill, proof?: ProofSummary): SkillSummary {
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
    trending: !!s.trending,
    source: s.source,
    author: s.author.name,
    fileCount: 1 + s.filePaths.length,
    wordCount: s.words,
    ...(proof ? { proof } : {}),
  };
}
