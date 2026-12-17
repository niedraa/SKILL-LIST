# SkillList — quality pass brief (review & upgrade existing skills)

You are upgrading existing Claude Agent Skills sold on SkillList (€2.99 each). Buyers must feel each one is an expert's playbook that clearly beats a plain prompt. Repo: /home/user/SKILL-LIST. Someone else is editing the web app in parallel: **only edit the category files assigned to you** (`src/content/skills/<category>.ts`). Do not run npm install, git, the dev server, or `scripts/export-content.ts`.

Read first: `scripts/CONTENT_BRIEF.md` (format, escaping rules, requirements), `src/content/types.ts`, and the current file(s) you own.

## Do not change
`slug`, `title`, `category`, `featured`, `publishedAt`, the number of skills, or their order. Keep the TypeScript structure and template-literal escaping (every backtick as \` and every `${` as \${ inside bodies and file contents).

## For every skill, check against this rubric and fix what fails
1. **Trigger**: `description` (200–600 chars, no `<`/`>`) says precisely what it does and when to use it, with realistic trigger phrases.
2. **Structure**: the body has `## When to use`, `## Inputs to gather`, `## Workflow` (numbered, concrete decision rules, thresholds, defaults), `## Output format` (exact template), `## Quality checklist`, `## Pitfalls to avoid`. Add whichever is missing (the audit flagged some).
3. **Power**: at least one non-obvious expert technique per skill — specific numbers, heuristics, frameworks applied step by step, edge cases and how to handle them. Remove anything generic ("make it engaging", "consider your audience") or replace it with an actionable rule.
4. **Worked example**: a short `## Example` showing a realistic input and the beginning of the expected output, when it is missing and helps.
5. **Bundled files**: every file path mentioned in the body must exist in `files`. Where a script or template would make the skill materially more useful (and none exists), add one. Scripts must be correct and actually run: create sample data in your own scratch dir (`/tmp/claude-0/s/618503206717/scratchpad/<your-name>/`) and execute them; fix bugs. Use only real APIs (Blender bpy 4.x/5.x, Figma Plugin API, pandas, etc.).
6. **Outcomes & prompts**: 3–6 concrete deliverables; 2–4 realistic prompts that match the description.
7. **Honesty**: no invented statistics, studies or guarantees. Legal/finance/health-adjacent skills keep the "not professional advice — have a professional review" instruction.
8. Body length 4,000–10,000 characters (move long reference material into a bundled `references/*.md` file).

## Validate before you finish
```bash
cd /home/user/SKILL-LIST
npx tsx scripts/validate-content.ts <category> [<category> ...]   # must print ✓ (only the first line matters; ignore the export --check part)
npx tsx scripts/audit-content.ts | grep -E "^(<category>)/" || true # must print nothing for your categories
npx tsc --noEmit --skipLibCheck --strict --module esnext --moduleResolution bundler --target es2022 src/content/skills/<category>.ts
```

Reply with a short summary: per category, which skills you strengthened and how (one line each), scripts added/fixed and how you tested them, and the validation output. Do not paste file contents.
