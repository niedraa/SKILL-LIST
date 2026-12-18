/**
 * Core content model for Yoda Skills. Every skill sold on the marketplace is a
 * Claude Agent Skill: a folder containing a SKILL.md (YAML frontmatter + body)
 * plus optional supporting files (scripts, templates, references).
 */

export type CategorySlug =
  | "seo"
  | "aeo-geo"
  | "marketing"
  | "social-media"
  | "blender-3d"
  | "figma-design"
  | "writing-books"
  | "frontend"
  | "backend-devops"
  | "data-analytics"
  | "ai-agents"
  | "video-audio"
  | "business-finance"
  | "legal-compliance"
  | "productivity"
  | "education-research"
  | "ecommerce"
  | "game-dev"
  | "career-life";

export type SkillLevel = "beginner" | "intermediate" | "advanced";

/** Where the skill can run. */
export type Compatibility = "claude-code" | "claude-ai" | "claude-api" | "agent-sdk";

export interface SkillFile {
  /** Relative path inside the skill folder, e.g. "scripts/export_glb.py" */
  path: string;
  content: string;
}

export interface SkillDefinition {
  /** kebab-case, globally unique, also used as the folder name and frontmatter `name` */
  slug: string;
  /** Human title shown in the marketplace, e.g. "Technical SEO Auditor" */
  title: string;
  category: CategorySlug;
  /** One sentence, <= 140 chars, benefit-oriented, shown on cards */
  tagline: string;
  /**
   * The frontmatter `description` Claude uses to decide when to load the skill.
   * Must say WHAT it does and WHEN to use it (trigger phrases). <= 1024 chars.
   */
  description: string;
  /** Tools / products this skill targets, e.g. ["Blender", "Python"] */
  tools: string[];
  /** Lowercase search tags */
  tags: string[];
  level: SkillLevel;
  compatibility: Compatibility[];
  /** 3-6 concrete deliverables the user gets, e.g. "Prioritized fix list (CSV)" */
  outcomes: string[];
  /** 2-4 example prompts a user would type to trigger it */
  examplePrompts: string[];
  /** Markdown body of SKILL.md (WITHOUT frontmatter; frontmatter is generated) */
  body: string;
  /** Optional supporting files bundled in the .zip */
  files?: SkillFile[];
  /** ISO date (YYYY-MM-DD) the skill was published */
  publishedAt: string;
  /** Mark a few per category as featured */
  featured?: boolean;
  /** Broad-appeal, in-demand skill: surfaced first and badged "Trending" in the marketplace */
  trending?: boolean;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  short: string;
  description: string;
  /** Legacy icon name (unused in the monochrome UI) */
  icon: string;
  /** Two hex colors used for gradients / 3D accents */
  colors: [string, string];
}
