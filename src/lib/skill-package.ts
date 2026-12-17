import { strToU8, zipSync } from "fflate";
import type { SkillDefinition } from "@/content/types";

function yamlString(s: string) {
  // Always double-quote and escape to keep frontmatter valid YAML.
  return `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, " ")}"`;
}

/** Builds the SKILL.md (frontmatter + body) exactly as Claude expects it. */
export function buildSkillMd(skill: Pick<SkillDefinition, "slug" | "description" | "body">): string {
  return `---\nname: ${skill.slug}\ndescription: ${yamlString(skill.description)}\n---\n\n${skill.body.trim()}\n`;
}

export function buildReadme(skill: Pick<SkillDefinition, "title" | "slug" | "tagline" | "examplePrompts">, siteUrl: string) {
  return `# ${skill.title}

${skill.tagline}

## Install

**Claude Code** — copy this folder to \`~/.claude/skills/${skill.slug}/\` (personal) or \`.claude/skills/${skill.slug}/\` (project).

**Claude.ai / Claude Desktop** — Settings → Capabilities → Skills → Upload skill, and select the \`${skill.slug}.zip\` file.

**Claude API / Agent SDK** — upload with the Skills API and reference it in your container configuration.

## Try it

${skill.examplePrompts.map((p) => `- "${p}"`).join("\n")}

---
Licensed for use by the purchaser. ${siteUrl}/skills/${skill.slug}
`;
}

/** Returns a zip archive with `<slug>/SKILL.md`, `<slug>/README.md` and every bundled file. */
export function buildSkillZip(skill: SkillDefinition, siteUrl: string): Uint8Array {
  const root = skill.slug;
  const entries: Record<string, Uint8Array> = {
    [`${root}/SKILL.md`]: strToU8(buildSkillMd(skill)),
    [`${root}/README.md`]: strToU8(buildReadme(skill, siteUrl)),
  };
  for (const f of skill.files ?? []) {
    const clean = f.path.replace(/^\/+/, "").replace(/\.\.(\/|\\)/g, "");
    if (!clean) continue;
    entries[`${root}/${clean}`] = strToU8(f.content);
  }
  return zipSync(entries, { level: 6, mtime: new Date("2026-01-01T00:00:00Z") });
}

/** Free preview: roughly the first third of the body, cut at a heading boundary. */
export function previewBody(body: string, ratio = 0.35): { preview: string; truncated: boolean } {
  if (body.length < 900) return { preview: body, truncated: false };
  const target = Math.floor(body.length * ratio);
  const lines = body.split("\n");
  let len = 0;
  const out: string[] = [];
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    if (len > target && !inFence && /^#{2,3}\s/.test(line)) break;
    out.push(line);
    len += line.length + 1;
    if (len > target * 1.8 && !inFence) break;
  }
  if (inFence) out.push("```");
  return { preview: out.join("\n"), truncated: true };
}
