"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { History } from "lucide-react";
import { recentStore } from "@/lib/local-store";
import { loadIndex } from "@/components/layout/command-palette";
import { CategoryIcon } from "@/components/category-icon";
import type { SkillSummary } from "@/lib/skill-types";

export function RecentlyViewed() {
  const recent = recentStore.useStore();
  const [index, setIndex] = useState<SkillSummary[]>([]);
  useEffect(() => {
    if (recent.length) loadIndex().then(setIndex);
  }, [recent.length]);
  const items = recent.map((s) => index.find((x) => x.slug === s)).filter((s): s is SkillSummary => !!s).slice(0, 8);
  if (!items.length) return null;
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted">
        <History className="size-3.5" /> Recently viewed
        <button onClick={() => recentStore.set([])} className="ml-auto normal-case tracking-normal hover:text-fg">
          Clear
        </button>
      </div>
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
        {items.map((s) => (
          <Link key={s.slug} href={`/skills/${s.slug}`} className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-card py-1.5 pl-1.5 pr-4 text-sm text-fg-soft transition hover:border-border-strong hover:text-fg">
            <CategoryIcon slug={s.category} boxed className="size-7 rounded-full" />
            {s.title}
          </Link>
        ))}
      </div>
    </div>
  );
}
