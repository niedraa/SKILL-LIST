"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { recentStore } from "@/lib/local-store";
import { loadIndex } from "@/components/layout/command-palette";
import type { SkillSummary } from "@/lib/skill-types";

export function RecentlyViewed() {
  const recent = recentStore.useStore();
  const [index, setIndex] = useState<SkillSummary[]>([]);
  useEffect(() => {
    if (recent.length) loadIndex().then(setIndex);
  }, [recent.length]);
  const items = recent.map((s) => index.find((x) => x.slug === s)).filter((s): s is SkillSummary => !!s).slice(0, 6);
  if (!items.length) return null;
  return (
    <div className="mb-5 flex items-baseline gap-4 overflow-hidden text-[12.5px]">
      <span className="meta shrink-0">Recently viewed</span>
      <div className="no-scrollbar flex gap-4 overflow-x-auto">
        {items.map((s) => (
          <Link key={s.slug} href={`/skills/${s.slug}`} className="shrink-0 text-fg-soft underline decoration-border underline-offset-4 hover:decoration-fg">
            {s.title}
          </Link>
        ))}
      </div>
      <button onClick={() => recentStore.set([])} className="meta ml-auto shrink-0 hover:text-fg">
        Clear
      </button>
    </div>
  );
}
