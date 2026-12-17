# SkillList — content brief for skill authors

You are writing premium content for "SkillList", a marketplace of Claude Agent Skills (each sold at 2.99 EUR). Repo: /home/user/SKILL-LIST (a Next.js app is being built in parallel by someone else — DO NOT touch any file other than the ones assigned to you; do not run npm install, git, or the dev server).

## What a Claude Agent Skill is
A folder with a SKILL.md: YAML frontmatter (`name`, `description`) + a markdown body of instructions Claude follows, plus optional bundled files (scripts/, templates/, references/) that the body references by relative path. Claude reads the description to decide when to load the skill, then follows the body. Good skills are specific, procedural, opinionated and actionable, with concrete templates, checklists, decision rules, thresholds and examples — a senior expert's knowledge compressed. They assume Claude is smart: no fluff, no generic advice ("make it engaging"), only things that change output quality. Imperative voice addressed to Claude.

## Your output
For EACH category assigned to you, create `src/content/skills/<category-slug>.ts` with exactly 10 skills:

```ts
import type { SkillDefinition } from "../types";

const skills: SkillDefinition[] = [
  {
    slug: "technical-seo-auditor",
    title: "Technical SEO Auditor",
    category: "seo",
    tagline: "...",
    description: "...",
    tools: ["Google Search Console", "Screaming Frog"],
    tags: ["seo", "audit", "core web vitals"],
    level: "intermediate",
    compatibility: ["claude-code", "claude-ai", "claude-api"],
    outcomes: ["...", "...", "..."],
    examplePrompts: ["...", "..."],
    publishedAt: "2026-03-14",
    featured: true,
    body: `# Technical SEO Auditor
...`,
    files: [{ path: "templates/audit-report.md", content: `...` }],
  },
];

export default skills;
```

Read `src/content/types.ts` (field docs) and `src/content/categories.ts` (category meaning) first.

## Requirements per skill
- slug: kebab-case, unique across the whole site, specific (e.g. "blender-procedural-buildings", not "buildings").
- description: 200–600 chars, says WHAT it does and WHEN to use it with trigger phrases ("Use when the user asks to…"). No `<` or `>` characters.
- body: 4,000–9,000 characters of real expert content. Recommended structure: `# Title`, short purpose, `## When to use`, `## Inputs to gather` (what to ask the user if missing), `## Workflow` (numbered concrete steps with decision rules and thresholds), `## Output format` (exact template), `## Quality checklist`, `## Pitfalls to avoid`, optionally `## Example`. Reference bundled files where they exist.
- files: include supporting files where they add real power (at least 4 of 10 skills per category): working Python scripts (e.g. Blender `bpy` scripts runnable with `blender -b -P`, pandas scripts), templates, checklists, JSON schemas, reference tables. Code must be correct and runnable — only APIs that actually exist; no "TODO" placeholders.
- tools: real product names. compatibility: include "claude-code" when the skill uses scripts/files on disk; "claude-ai" and "claude-api" when it works in chat; "agent-sdk" when relevant.
- level, tags (3–8 lowercase), outcomes (3–6 concrete deliverables), examplePrompts (2–4 realistic user requests).
- publishedAt: spread between 2026-01-05 and 2026-12-15. Mark exactly 2 skills per category `featured: true` (the most broadly appealing).
- Cover the category broadly — beginner to advanced, different sub-niches, most-searched use cases first. Everything in English.
- Accuracy: no invented statistics, no fake studies, no made-up API endpoints. Legal/finance/health-adjacent skills must instruct Claude to add a "not legal/financial advice — have a professional review" note where appropriate.

## TypeScript escaping (critical)
Bodies and file contents are template literals. Inside them you MUST escape every backtick as \` and every `${` as \${ (markdown code fences become \`\`\`python). One unescaped backtick breaks the build.

## Validate
After writing each file run: `cd /home/user/SKILL-LIST && npx tsx scripts/validate-content.ts <category-slug>` and fix every error until it prints ✓. Also run `npx tsc --noEmit --skipLibCheck --strict --module esnext --moduleResolution bundler --target es2022 src/content/skills/<category-slug>.ts` and fix type errors.

When done, reply with a short summary: file(s) written, skill titles, and the validation output. Do not paste the content back.
