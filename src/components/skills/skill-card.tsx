"use client";

import Link from "next/link";
import { categoryBySlug } from "@/content/categories";
import type { SkillSummary } from "@/lib/skill-types";
import type { SkillStats } from "@/lib/search";
import { PRICE_LABEL } from "@/lib/config";
import { cn, levelLabel } from "@/lib/utils";
import { catNo } from "@/lib/format";
import { AddToCartIcon } from "./cart-buttons";

/**
 * Typographic index card. Hairline frame comes from the parent grid (gap-px on a border-coloured
 * background); on hover the whole card inverts.
 */
export function SkillCard({ skill, stats, owned, layout = "grid", priority }: { skill: SkillSummary; stats?: SkillStats; owned?: boolean; layout?: "grid" | "list"; priority?: boolean }) {
  const cat = categoryBySlug[skill.category];
  const isNew = Date.parse(skill.publishedAt) > Date.parse("2026-11-15");
  const rating = stats && stats.reviews > 0 ? `★ ${stats.rating.toFixed(1)} (${stats.reviews})` : null;

  if (layout === "list")
    return (
      <article className="group relative grid grid-cols-[4rem_1fr_auto] items-baseline gap-4 bg-bg px-4 py-4 transition-colors hover:bg-fg hover:text-bg md:grid-cols-[4.5rem_2fr_1fr_1fr_auto]" data-testid="skill-card">
        <span className="font-mono text-[11px] text-muted group-hover:text-bg/60">{catNo(skill.no)}</span>
        <h3 className="min-w-0 truncate text-[15px] font-medium tracking-tight">
          <Link href={`/skills/${skill.slug}`} prefetch={priority ? true : undefined} className="after:absolute after:inset-0">
            {skill.title}
          </Link>
        </h3>
        <span className="meta hidden group-hover:text-bg/60 md:block">{cat.name}</span>
        <span className="meta hidden truncate group-hover:text-bg/60 md:block">{skill.tools.slice(0, 2).join(" · ")}</span>
        <span className="flex items-baseline gap-4">
          {owned ? <span className="meta group-hover:text-bg">Owned</span> : <><span className="font-mono text-xs">{PRICE_LABEL}</span><AddToCartIcon slug={skill.slug} title={skill.title} /></>}
        </span>
      </article>
    );

  return (
    <article className="group relative flex min-h-[17rem] flex-col bg-bg p-5 transition-colors duration-150 hover:bg-fg hover:text-bg" data-testid="skill-card">
      <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-muted group-hover:text-bg/60">
        <span>{catNo(skill.no)}</span>
        <span className="truncate">
          {isNew && <span className="mr-2 text-fg group-hover:text-bg">New</span>}
          {cat.name}
        </span>
      </div>
      <h3 className="mt-8 text-[22px] font-medium leading-[1.08] tracking-[-0.025em]">
        <Link href={`/skills/${skill.slug}`} prefetch={priority ? true : undefined} className="after:absolute after:inset-0 focus-visible:outline-none">
          {skill.title}
        </Link>
      </h3>
      <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted group-hover:text-bg/70">{skill.tagline}</p>
      <div className="mt-auto pt-6">
        <div className="truncate font-mono text-[11px] text-muted group-hover:text-bg/60">
          {levelLabel[skill.level]} · {skill.tools.slice(0, 3).join(" · ")}
          {skill.source === "community" && ` · by ${skill.author}`}
        </div>
        <div className={cn("mt-3 flex items-baseline justify-between border-t border-border pt-3 group-hover:border-bg/20")}>
          <span className="font-mono text-xs">
            {owned ? "Owned" : PRICE_LABEL}
            {rating && <span className="ml-3 text-muted group-hover:text-bg/60">{rating}</span>}
          </span>
          {!owned && <AddToCartIcon slug={skill.slug} title={skill.title} />}
        </div>
      </div>
    </article>
  );
}

export function SkillGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4", className)}>{children}</div>;
}

export function SkillCardSkeleton() {
  return <div className="skeleton min-h-[17rem]" />;
}
