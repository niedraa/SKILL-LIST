"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/ui/copy-button";

export function InstallTabs({ slug }: { slug: string }) {
  const tabs = [
    {
      id: "code",
      label: "Claude Code",
      steps: ["Download the .zip from your library.", "Unzip it into your skills folder:", "Restart Claude Code — the skill loads automatically when relevant."],
      cmd: `unzip ${slug}.zip -d ~/.claude/skills/`,
    },
    {
      id: "app",
      label: "Claude.ai & Desktop",
      steps: ["Open Settings → Capabilities and enable Skills.", "Click “Upload skill” and pick the .zip file.", "Ask Claude naturally — it activates the skill on matching requests."],
    },
    {
      id: "api",
      label: "API & Agent SDK",
      steps: ["Upload the folder with the Skills API (beta).", "Reference the returned skill_id in your container config.", "Enable the code execution tool so Claude can run bundled scripts."],
      cmd: `# Agent SDK: place the folder in .claude/skills/${slug}/ of your project`,
    },
  ];
  const [tab, setTab] = useState(tabs[0].id);
  const t = tabs.find((x) => x.id === tab)!;
  return (
    <div className="surface overflow-hidden">
      <div role="tablist" className="flex gap-1 border-b border-border p-1.5">
        {tabs.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            onClick={() => setTab(x.id)}
            className={cn("rounded-lg px-3 py-1.5 text-sm transition", tab === x.id ? "bg-fg/[0.07] text-fg" : "text-muted hover:text-fg")}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="p-5">
        <ol className="space-y-2.5">
          {t.steps.map((s, i) => (
            <li key={i} className="flex gap-3 text-sm text-fg-soft">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-fg/[0.07] text-[11px] font-semibold text-fg">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        {t.cmd && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-bg-sunken px-3 py-2.5">
            <code className="truncate font-mono text-xs text-fg-soft">{t.cmd}</code>
            <CopyButton value={t.cmd} />
          </div>
        )}
      </div>
    </div>
  );
}
