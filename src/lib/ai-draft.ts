import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { categories } from "@/content/categories";

export function aiDraftEnabled() {
  return !!process.env.ANTHROPIC_API_KEY;
}

const DraftSchema = z.object({
  title: z.string(),
  slug: z.string(),
  category: z.enum(categories.map((c) => c.slug) as [string, ...string[]]),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  tagline: z.string(),
  description: z.string(),
  tools: z.array(z.string()),
  tags: z.array(z.string()),
  examplePrompts: z.array(z.string()),
  outcomes: z.array(z.string()),
  body: z.string(),
});

export type AiDraft = z.infer<typeof DraftSchema>;

const SYSTEM = `You write Claude Agent Skills (SKILL.md) for a marketplace where buyers pay for real expertise.
A skill body is markdown instructions Claude follows, addressed to Claude in the imperative voice. Make it specific and procedural:
"# Title", a short purpose, "## When to use", "## Inputs to gather", "## Workflow" (numbered steps with concrete decision rules and thresholds),
"## Output format" (an exact template), "## Quality checklist" and "## Pitfalls to avoid". Aim for 4,000-8,000 characters.
No generic advice, no invented statistics or studies, no made-up APIs. For legal, financial or health topics, tell Claude to note that the output is not professional advice.
Field rules: slug is kebab-case, at most 64 characters, and must not contain "claude" or "anthropic". title is at most 60 characters. tagline is one benefit-driven sentence of at most 140 characters.
description is 200-600 characters, says what the skill does AND when to use it ("Use when the user asks to ..."), and contains no < or > characters.
tags: 3-8 lowercase strings. examplePrompts: 3 realistic requests. outcomes: 3-5 concrete deliverables. Do not put YAML frontmatter in body.`;

/** Drafts a complete skill from a short brief. Throws on refusal or invalid output. */
export async function draftSkillWithClaude(brief: string, hint: { title?: string; category?: string }): Promise<AiDraft> {
  const client = new Anthropic();
  const response = await client.beta.messages.parse(
    {
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "medium", format: betaZodOutputFormat(DraftSchema) },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `Write a complete skill from this brief.\n\nWorking title: ${hint.title || "(choose one)"}\nPreferred category: ${hint.category || "(choose the best fit)"}\n\n<brief>\n${brief}\n</brief>`,
        },
      ],
    },
    { timeout: 180_000 },
  );
  if (response.stop_reason === "refusal") throw new Error("Claude declined to draft this skill. Try rephrasing your brief.");
  if (response.stop_reason === "max_tokens") throw new Error("The draft was too long. Try a narrower brief.");
  const parsed = response.parsed_output;
  if (!parsed) throw new Error("Claude returned an invalid draft. Please try again.");
  return parsed;
}
