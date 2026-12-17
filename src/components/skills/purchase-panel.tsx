"use client";

import { Download, FileText, Terminal } from "lucide-react";
import { useEffect } from "react";
import { useOwned } from "@/lib/client-data";
import { trackRecent } from "@/lib/local-store";
import { BuyBox } from "./cart-buttons";
import { buttonClass } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";

export function PurchasePanel({ slug, title }: { slug: string; title: string }) {
  const owned = useOwned();
  useEffect(() => trackRecent(slug), [slug]);
  if (owned.has(slug)) {
    const cmd = `mkdir -p ~/.claude/skills && curl -fsSL -H "Authorization: Bearer $SKILLLIST_TOKEN" ${window.location.origin}/api/v1/skills/${slug}/download -o /tmp/${slug}.zip && unzip -o /tmp/${slug}.zip -d ~/.claude/skills/`;
    return (
      <div className="space-y-3" data-testid="owned-panel">
        <div className="rounded-xl bg-success/10 px-3 py-2 text-sm font-medium text-success">✓ You own this skill — lifetime access</div>
        <div className="flex flex-wrap gap-2">
          <a href={`/api/v1/skills/${slug}/download`} className={buttonClass("primary", "lg", "flex-1")} data-testid="download-zip" download>
            <Download /> Download .zip
          </a>
          <a href={`/api/v1/skills/${slug}/download?format=md`} className={buttonClass("secondary", "lg")} download>
            <FileText /> SKILL.md
          </a>
        </div>
        <div className="rounded-xl border border-border bg-bg-sunken p-3">
          <div className="mb-1.5 flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <Terminal className="size-3.5" /> Install with your API token
            </span>
            <CopyButton value={cmd} />
          </div>
          <code className="block truncate font-mono text-[11px] text-fg-soft">{cmd}</code>
        </div>
      </div>
    );
  }
  return <BuyBox slug={slug} title={title} />;
}
