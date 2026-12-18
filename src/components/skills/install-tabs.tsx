"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/ui/copy-button";
import { AiLogo } from "@/components/ai-logos";
import { useLocale } from "@/i18n/locale";

type Tab = { id: string; label: string; logo: string; steps: string; cmd?: string };

const TABS: Tab[] = [
  { id: "code", label: "Claude Code", logo: "claude", steps: "code", cmd: "unzip {slug}.zip -d ~/.claude/skills/" },
  { id: "app", label: "Claude.ai", logo: "claude", steps: "app" },
  { id: "chatgpt", label: "ChatGPT", logo: "chatgpt", steps: "chatgpt" },
  { id: "gemini", label: "Gemini", logo: "googlegemini", steps: "gemini" },
  { id: "cursor", label: "Cursor", logo: "cursor", steps: "cursor" },
  { id: "copilot", label: "Copilot", logo: "githubcopilot", steps: "copilot" },
  { id: "agents", label: "install.agents", logo: "agents", steps: "agentsSteps" },
  { id: "any", label: "install.anyAi", logo: "any", steps: "any" },
  { id: "mcp", label: "MCP", logo: "agents", steps: "mcp" },
];

/** How to use the skill in each assistant. Every format is downloadable from the library once owned. */
export function InstallTabs({ slug }: { slug: string }) {
  const { t: tr } = useLocale();
  const tabs = TABS;
  const [tab, setTab] = useState(tabs[0].id);
  const t = tabs.find((x) => x.id === tab)!;
  return (
    <div data-testid="install-tabs">
      <div role="tablist" className="no-scrollbar flex gap-1 overflow-x-auto rounded-full bg-bg-sunken p-1">
        {tabs.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-all",
              tab === x.id ? "bg-bg-elev text-fg shadow-sm ring-1 ring-border" : "text-muted hover:text-fg",
            )}
          >
            <AiLogo id={x.logo} className="size-3.5" />
            {x.label.startsWith("install.") ? tr(x.label) : x.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-5">
        <ol className="space-y-2 text-[14px]">
          {[1, 2, 3].map((i) => (
            <li key={i} className="flex gap-3">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-indigo-50 text-[11px] font-semibold text-indigo-600">{i}</span>
              {tr(`install.${t.steps}.s${i}`, { slug })}
            </li>
          ))}
        </ol>
        {t.cmd && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-bg-sunken px-4 py-3">
            <code className="truncate font-mono text-xs">{t.cmd.replace("{slug}", slug)}</code>
            <CopyButton value={t.cmd.replace("{slug}", slug)} />
          </div>
        )}
      </div>
    </div>
  );
}
