"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { recentStore } from "@/lib/local-store";
import { loadIndex } from "@/components/layout/command-palette";
import type { SkillSummary } from "@/lib/skill-types";
import { useLocale } from "@/i18n/locale";

export function RecentlyViewed() {
  const recent = recentStore.useStore();
  const { t } = useLocale();
  const [index, setIndex] = useState<SkillSummary[]>([]);
  useEffect(() => {
    if (recent.length) loadIndex().then(setIndex);
  }, [recent.length]);
  const items = recent.map((s) => index.find((x) => x.slug === s)).filter((s): s is SkillSummary => !!s).slice(0, 6);
  if (!items.length) return null;
  return (
    <div className="mb-6 flex items-center gap-3 overflow-hidden text-[12.5px]">
      <span className="eyebrow shrink-0 !text-[11px]">{t("market.recent")}</span>
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
        {items.map((s) => (
          <Link key={s.slug} href={`/skills/${s.slug}`} className="shrink-0 rounded-full border border-border bg-bg-elev px-3 py-1 font-medium text-fg-soft shadow-sm transition-colors hover:border-fg/30 hover:text-fg">
            {s.title}
          </Link>
        ))}
      </div>
      <button onClick={() => recentStore.set([])} className="meta ml-auto shrink-0 hover:text-fg">
        {t("market.clear")}
      </button>
    </div>
  );
}
