"use client";

import { useEffect } from "react";
import { useOwned } from "@/lib/client-data";
import { trackRecent } from "@/lib/local-store";
import { BuyBox } from "./cart-buttons";
import { buttonClass } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { ExportMenu } from "./export-menu";
import { useLocale } from "@/i18n/locale";

export function PurchasePanel({ slug, title }: { slug: string; title: string }) {
  const owned = useOwned();
  const { t } = useLocale();
  useEffect(() => trackRecent(slug), [slug]);
  if (owned.has(slug)) {
    const cmd = `curl -fsSL -H "Authorization: Bearer $SKILLLIST_TOKEN" ${window.location.origin}/api/v1/skills/${slug}/download -o /tmp/${slug}.zip && unzip -o /tmp/${slug}.zip -d ~/.claude/skills/`;
    return (
      <div className="grid gap-2" data-testid="owned-panel">
        <div className="flex items-center gap-1.5 pb-1 text-[13px] font-medium text-emerald-700">
          <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
            <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          {t("skill.inLibrary")}
        </div>
        <a href={`/api/v1/skills/${slug}/download`} className={buttonClass("primary", "md", "w-full justify-between")} data-testid="download-zip" download>
          <span>{t("skill.download")}</span>
          <span className="opacity-70">.zip</span>
        </a>
        <a href={`/api/v1/skills/${slug}/download?format=md`} className={buttonClass("secondary", "md", "w-full justify-between")} download>
          <span>{t("skill.mdOnly")}</span>
          <span className="text-muted">.md</span>
        </a>
        <ExportMenu slug={slug} align="left" />
        <div className="mt-2 rounded-2xl bg-bg-sunken p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-muted">{t("skill.apiInstall")}</span>
            <CopyButton value={cmd} />
          </div>
          <code className="mt-1.5 block truncate font-mono text-[11px] text-muted">{cmd}</code>
        </div>
      </div>
    );
  }
  return <BuyBox slug={slug} title={title} />;
}
