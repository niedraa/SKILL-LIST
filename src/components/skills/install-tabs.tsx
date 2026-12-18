"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/ui/copy-button";
import { AiLogo } from "@/components/ai-logos";

type Tab = { id: string; label: string; logo: string; steps: string[]; cmd?: string };

/** How to use the skill in each assistant. Every format is downloadable from the library once owned. */
export function InstallTabs({ slug }: { slug: string }) {
  const tabs: Tab[] = [
    { id: "code", label: "Claude Code", logo: "claude", steps: ["Download the .zip from your library.", "Unzip it into your skills folder.", "Restart Claude Code — the skill loads when relevant."], cmd: `unzip ${slug}.zip -d ~/.claude/skills/` },
    { id: "app", label: "Claude.ai", logo: "claude", steps: ["Settings → Capabilities → enable Skills.", "Upload skill → choose the .zip.", "Ask naturally — Claude activates it on matching requests."] },
    { id: "chatgpt", label: "ChatGPT", logo: "chatgpt", steps: ["Library → Use in other AIs → ChatGPT.", "Create a Custom GPT (or a Project): paste instructions.txt, upload the knowledge/ files.", "Turn on Code Interpreter if the skill bundles scripts."] },
    { id: "gemini", label: "Gemini", logo: "googlegemini", steps: ["Library → Use in other AIs → Gemini.", "Gems → New Gem: paste instructions.txt and add the knowledge files.", "Chat with your Gem — it follows the skill's method."] },
    { id: "cursor", label: "Cursor", logo: "cursor", steps: ["Library → Use in other AIs → Cursor.", "Unzip at your project root (.cursor/rules + .cursor/skills).", "The agent loads the rule when your request matches, or type @" + slug + "."] },
    { id: "copilot", label: "Copilot", logo: "githubcopilot", steps: ["Library → Use in other AIs → GitHub Copilot.", "Unzip at your repo root (.github/prompts + .github/skills).", `In Copilot Chat type /${slug}.`] },
    { id: "agents", label: "Codex & agents", logo: "agents", steps: ["Library → Use in other AIs → Codex, Gemini CLI & other agents.", "Copy skills/" + slug + " into your repo and merge the AGENTS.md entry.", "Any agent that reads AGENTS.md (Codex, Gemini CLI, Windsurf, Aider…) will use it."] },
    { id: "any", label: "Any AI", logo: "any", steps: ["Library → Use in other AIs → Universal prompt.", "Paste the .md as your first message in Mistral, Perplexity, DeepSeek, Meta AI…", "Ask your question — the assistant follows the skill."] },
    { id: "mcp", label: "MCP", logo: "agents", steps: ["Account → API tokens: create a token.", "Add the SkillList MCP server to Claude Desktop, Claude Code, Cursor or VS Code (copy-paste config in Account → MCP server).", `Ask: "Use SkillList's ${slug} skill" — your AI loads it on demand.`] },
  ];
  const [tab, setTab] = useState(tabs[0].id);
  const t = tabs.find((x) => x.id === tab)!;
  return (
    <div data-testid="install-tabs">
      <div role="tablist" className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
        {tabs.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={cn("flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors", tab === x.id ? "border-fg bg-fg text-bg" : "border-border bg-bg text-fg-soft hover:border-fg/40")}
          >
            <span className={cn("grid size-4 place-items-center rounded-full", tab === x.id && "bg-white")}>
              <AiLogo id={x.logo} className="size-3.5" />
            </span>
            {x.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-4">
        <ol className="space-y-2 text-[14px]">
          {t.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-indigo-100 text-[11px] font-semibold text-indigo-700">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        {t.cmd && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-bg-sunken px-4 py-3">
            <code className="truncate font-mono text-xs">{t.cmd}</code>
            <CopyButton value={t.cmd} />
          </div>
        )}
      </div>
    </div>
  );
}
