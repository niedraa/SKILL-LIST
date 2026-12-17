"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/ui/copy-button";

export function InstallTabs({ slug }: { slug: string }) {
  const tabs = [
    { id: "code", label: "Claude Code", steps: ["Download the .zip from your library.", "Unzip it into your skills folder.", "Restart Claude Code — the skill loads when relevant."], cmd: `unzip ${slug}.zip -d ~/.claude/skills/` },
    { id: "app", label: "Claude.ai & Desktop", steps: ["Settings → Capabilities → enable Skills.", "Upload skill → choose the .zip.", "Ask naturally — Claude activates it on matching requests."] },
    { id: "api", label: "API & Agent SDK", steps: ["Upload the folder with the Skills API.", "Reference its skill_id in your container config.", "Enable code execution so bundled scripts can run."], cmd: `# Agent SDK: place the folder in .claude/skills/${slug}/` },
  ];
  const [tab, setTab] = useState(tabs[0].id);
  const t = tabs.find((x) => x.id === tab)!;
  return (
    <div>
      <div role="tablist" className="flex gap-5 border-b border-border text-[12.5px]">
        {tabs.map((x) => (
          <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => setTab(x.id)} className={cn("-mb-px border-b pb-2.5", tab === x.id ? "border-fg text-fg" : "border-transparent text-muted hover:text-fg")}>
            {x.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-4">
        <ol className="space-y-1.5 text-[13.5px]">
          {t.steps.map((s, i) => (
            <li key={i} className="grid grid-cols-[2.5rem_1fr]">
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
        {t.cmd && (
          <div className="mt-4 flex items-center justify-between gap-3 bg-bg-sunken px-4 py-3">
            <code className="truncate font-mono text-xs">{t.cmd}</code>
            <CopyButton value={t.cmd} />
          </div>
        )}
      </div>
    </div>
  );
}
