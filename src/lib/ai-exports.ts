import { strToU8, zipSync } from "fflate";
import type { SkillDefinition } from "@/content/types";
import { buildSkillMd } from "./skill-package";

/**
 * One skill, every assistant. Each export wraps the same SKILL.md and bundled files in the layout the
 * target tool reads natively (Custom GPT / Gem knowledge, Cursor rules, Copilot prompt files, AGENTS.md)
 * plus a plain "universal prompt" for any chat assistant.
 */

export const EXPORT_FORMATS = {
  claude: { label: "Claude (Agent Skill)", ext: "zip", note: "Native skill folder for Claude Code, Claude.ai and the API." },
  chatgpt: { label: "ChatGPT (Custom GPT / Project)", ext: "zip", note: "Instructions + knowledge files for a Custom GPT or a ChatGPT Project." },
  gemini: { label: "Gemini (Gem)", ext: "zip", note: "Instructions + knowledge files for a Gemini Gem." },
  cursor: { label: "Cursor (rules)", ext: "zip", note: "A .cursor/rules/*.mdc rule plus the bundled files." },
  copilot: { label: "GitHub Copilot (prompt file)", ext: "zip", note: "A .github/prompts/*.prompt.md file plus the bundled files." },
  agents: { label: "Codex, Gemini CLI & other agents (AGENTS.md)", ext: "zip", note: "Skill folder + an AGENTS.md entry that tells any coding agent when to use it." },
  prompt: { label: "Universal prompt (any AI)", ext: "md", note: "One Markdown file to paste into Mistral, Perplexity, DeepSeek, Meta AI or any chat." },
} as const;
export type ExportFormat = keyof typeof EXPORT_FORMATS;

export function isExportFormat(f: string | null): f is ExportFormat {
  return !!f && f in EXPORT_FORMATS;
}

type Full = SkillDefinition;

const clean = (p: string) => p.replace(/^\/+/, "").replace(/\.\.(\/|\\)/g, "");
const isText = (p: string) => /\.(md|txt|csv|json|ya?ml|py|mjs|js|ts|tsx|sh|gs|sql|html|css|liquid|gd|cs|hlsl|shader|ink|yarn|mdc|toml|xml)$/i.test(p);

function zip(entries: Record<string, string>): Uint8Array {
  const out: Record<string, Uint8Array> = {};
  for (const [k, v] of Object.entries(entries)) out[k] = strToU8(v);
  return zipSync(out, { level: 6, mtime: new Date("2026-01-01T00:00:00Z") });
}

function filesUnder(skill: Full, base: string) {
  const out: Record<string, string> = {};
  for (const f of skill.files ?? []) {
    const p = clean(f.path);
    if (p) out[`${base}/${p}`] = f.content;
  }
  return out;
}

function scriptsNote(skill: Full) {
  const scripts = (skill.files ?? []).filter((f) => /^scripts\//.test(f.path)).map((f) => f.path);
  return scripts.length
    ? `This skill bundles ${scripts.length} script${scripts.length > 1 ? "s" : ""} (${scripts.join(", ")}). Run them where code can execute (ChatGPT/Gemini code tools, a terminal, or a coding agent). Without code execution, follow the manual steps in the instructions.`
    : "This skill has no scripts: it works in any chat assistant.";
}

function chatInstructions(skill: Full, assistant: string) {
  return `You are an expert assistant running the "${skill.title}" skill.

What it does: ${skill.tagline}

When to apply it: ${skill.description}

How to work:
1. The full method is in the knowledge file SKILL.md. Read it before answering and follow its workflow, output format and quality checklist exactly.
2. Use the other knowledge files (templates, references, scripts) when SKILL.md points to them.
3. Ask for missing inputs that SKILL.md lists as required instead of guessing. Never invent facts, numbers or sources.
4. ${scriptsNote(skill)}

Answer in the user's language. (${assistant} edition, from Yoda Skills.)
`;
}

function knowledgeFiles(skill: Full, max: number) {
  // Gems and GPTs cap the number of knowledge files: keep SKILL.md separate and merge the rest if needed.
  const files = (skill.files ?? []).filter((f) => isText(f.path));
  const out: Record<string, string> = { "knowledge/SKILL.md": buildSkillMd(skill) };
  if (files.length + 1 <= max) {
    for (const f of files) out[`knowledge/${clean(f.path).replace(/\//g, "__")}`] = f.content;
  } else {
    out["knowledge/bundled-files.md"] = files.map((f) => `## File: ${f.path}\n\n\`\`\`\n${f.content}\n\`\`\`\n`).join("\n");
  }
  return out;
}

function starters(skill: Full) {
  return skill.examplePrompts.slice(0, 4).join("\n") + "\n";
}

export function buildExport(skill: Full, format: ExportFormat, siteUrl: string): { body: Uint8Array | string; filename: string; type: string } {
  const slug = skill.slug;
  const link = `${siteUrl}/skills/${slug}`;
  const license = `Licensed for use by the purchaser. ${link}`;
  switch (format) {
    case "chatgpt":
      return {
        filename: `${slug}-chatgpt.zip`,
        type: "application/zip",
        body: zip({
          "instructions.txt": chatInstructions(skill, "ChatGPT"),
          "conversation-starters.txt": starters(skill),
          ...knowledgeFiles(skill, 20),
          "README.md": `# ${skill.title} for ChatGPT

**Custom GPT** (Explore GPTs → Create → Configure):
1. Name: ${skill.title}
2. Instructions: paste \`instructions.txt\`.
3. Conversation starters: one line each from \`conversation-starters.txt\`.
4. Knowledge: upload every file in \`knowledge/\`.
5. Capabilities: turn on *Code Interpreter & Data Analysis* if the skill bundles scripts.

**ChatGPT Project** instead: paste \`instructions.txt\` into the project instructions and add the \`knowledge/\` files to the project.

${scriptsNote(skill)}

${license}
`,
        }),
      };
    case "gemini":
      return {
        filename: `${slug}-gemini.zip`,
        type: "application/zip",
        body: zip({
          "instructions.txt": chatInstructions(skill, "Gemini"),
          ...knowledgeFiles(skill, 10),
          "README.md": `# ${skill.title} for Gemini

Create a **Gem**: open Gemini, then Gems → New Gem.
1. Name: ${skill.title}
2. Instructions: paste \`instructions.txt\`.
3. Knowledge: add the files in \`knowledge/\`. Gems take up to 10 files; extra files are already merged into \`bundled-files.md\`.

Try: ${skill.examplePrompts[0] ?? ""}

${scriptsNote(skill)}

${license}
`,
        }),
      };
    case "cursor":
      return {
        filename: `${slug}-cursor.zip`,
        type: "application/zip",
        body: zip({
          [`.cursor/rules/${slug}.mdc`]: `---
description: ${skill.description.replace(/\n/g, " ").slice(0, 500)}
globs:
alwaysApply: false
---

# ${skill.title}

Bundled files for this rule live in \`.cursor/skills/${slug}/\`. Paths like \`scripts/x.py\` below are relative to that folder.

${skill.body.trim()}
`,
          ...filesUnder(skill, `.cursor/skills/${slug}`),
          [`.cursor/skills/${slug}/README.md`]: `# ${skill.title} for Cursor

Unzip at the root of your project. Cursor picks up \`.cursor/rules/${slug}.mdc\` as an *Agent Requested* rule: the agent loads it when your request matches its description. You can also add it explicitly with @${slug}.

${license}
`,
        }),
      };
    case "copilot":
      return {
        filename: `${slug}-copilot.zip`,
        type: "application/zip",
        body: zip({
          [`.github/prompts/${slug}.prompt.md`]: `---
mode: agent
description: ${skill.tagline.replace(/\n/g, " ")}
---

# ${skill.title}

Bundled files live in \`.github/skills/${slug}/\`. Paths like \`scripts/x.py\` below are relative to that folder.

${skill.body.trim()}
`,
          ...filesUnder(skill, `.github/skills/${slug}`),
          [`.github/skills/${slug}/README.md`]: `# ${skill.title} for GitHub Copilot

Unzip at the root of your repository. In VS Code Copilot Chat, type \`/${slug}\` to run the prompt file, or attach it with *Add context → Prompt*.

${license}
`,
        }),
      };
    case "agents":
      return {
        filename: `${slug}-agents.zip`,
        type: "application/zip",
        body: zip({
          [`skills/${slug}/SKILL.md`]: buildSkillMd(skill),
          ...filesUnder(skill, `skills/${slug}`),
          "AGENTS.md": `# Skills

## ${skill.title}
When a task matches this description, read \`skills/${slug}/SKILL.md\` first and follow it exactly. Its bundled files sit next to it.

> ${skill.description.replace(/\n/g, " ")}
`,
          "README.md": `# ${skill.title} for Codex, Gemini CLI, Cursor, Windsurf, Aider and other coding agents

1. Copy \`skills/${slug}/\` into your repository.
2. Merge the section from \`AGENTS.md\` into your repository's \`AGENTS.md\`, or into \`GEMINI.md\` for Gemini CLI.

Agents that read AGENTS.md then load the skill when a task matches. Agents with native Agent Skills support can also use \`skills/${slug}/\` directly.

${license}
`,
        }),
      };
    case "prompt": {
      const extras = (skill.files ?? [])
        .filter((f) => /\.(md|txt|csv|json|ya?ml)$/i.test(f.path) && f.content.length <= 6000)
        .map((f) => `\n---\n### Attached file: ${f.path}\n\n\`\`\`\n${f.content.trim()}\n\`\`\`\n`)
        .join("");
      const omitted = (skill.files ?? []).filter((f) => !(/\.(md|txt|csv|json|ya?ml)$/i.test(f.path) && f.content.length <= 6000)).map((f) => f.path);
      return {
        filename: `${slug}-prompt.md`,
        type: "text/markdown; charset=utf-8",
        body: `<!-- Paste everything below as your first message (or into custom instructions) in any AI assistant. -->
# Skill: ${skill.title}

Act as an expert running this skill. Follow the method below exactly: its workflow, output format and quality checklist. Ask for required inputs you don't have. Never invent facts or numbers.

${skill.body.trim()}
${extras}
${omitted.length ? `\n---\n_Not included (download the full package to use them): ${omitted.join(", ")}._\n` : ""}
---
${license}
`,
      };
    }
    default:
      throw new Error("unsupported format");
  }
}
