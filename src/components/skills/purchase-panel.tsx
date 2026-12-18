"use client";

import { useEffect } from "react";
import { useOwned } from "@/lib/client-data";
import { trackRecent } from "@/lib/local-store";
import { BuyBox } from "./cart-buttons";
import { buttonClass } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { ExportMenu } from "./export-menu";

export function PurchasePanel({ slug, title }: { slug: string; title: string }) {
  const owned = useOwned();
  useEffect(() => trackRecent(slug), [slug]);
  if (owned.has(slug)) {
    const cmd = `curl -fsSL -H "Authorization: Bearer $SKILLLIST_TOKEN" ${window.location.origin}/api/v1/skills/${slug}/download -o /tmp/${slug}.zip && unzip -o /tmp/${slug}.zip -d ~/.claude/skills/`;
    return (
      <div className="grid gap-2" data-testid="owned-panel">
        <div className="meta pb-1 text-fg">In your library</div>
        <a href={`/api/v1/skills/${slug}/download`} className={buttonClass("primary", "md", "w-full justify-between")} data-testid="download-zip" download>
          <span>Download</span>
          <span className="font-mono">.zip</span>
        </a>
        <a href={`/api/v1/skills/${slug}/download?format=md`} className={buttonClass("secondary", "md", "w-full justify-between")} download>
          <span>SKILL.md only</span>
          <span className="font-mono">.md</span>
        </a>
        <ExportMenu slug={slug} align="left" />
        <div className="mt-2 border border-border p-3">
          <div className="flex items-center justify-between">
            <span className="meta">Install via API token</span>
            <CopyButton value={cmd} />
          </div>
          <code className="mt-1.5 block truncate font-mono text-[11px] text-muted">{cmd}</code>
        </div>
      </div>
    );
  }
  return <BuyBox slug={slug} title={title} />;
}
