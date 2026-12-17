"use client";

import Link from "next/link";
import { categoryBySlug } from "@/content/categories";
import type { SkillSummary } from "@/lib/skill-types";
import type { SkillStats } from "@/lib/search";
import { PRICE_LABEL } from "@/lib/config";
import { cn, levelLabel } from "@/lib/utils";
import { categoryCode, catNo, figNo } from "@/lib/format";
import { SkillCover } from "@/components/skill-cover";
import { AddToCartIcon } from "./cart-buttons";

/** Specimen card: generative plate, caption strip, title, tagline, price. */
export function SkillCard({ skill, stats, owned, layout = "grid", priority }: { skill: SkillSummary; stats?: SkillStats; owned?: boolean; layout?: "grid" | "list" | "feature"; priority?: boolean }) {
  const cat = categoryBySlug[skill.category];
  const isNew = Date.parse(skill.publishedAt) > Date.parse("2026-11-15");
  const rating = stats && stats.reviews > 0 ? `★ ${stats.rating.toFixed(1)} · ${stats.reviews}` : null;
  const href = `/skills/${skill.slug}`;

  if (layout === "list")
    return (
      <article className="group relative grid grid-cols-[3.5rem_4.5rem_1fr_auto] items-center gap-4 bg-bg-elev px-3 py-2 transition-colors hover:bg-fg hover:text-bg md:grid-cols-[3.5rem_4.5rem_2fr_1.2fr_1fr_auto]" data-testid="skill-card">
        <div className="overflow-hidden border border-border group-hover:border-bg/20">
          <SkillCover slug={skill.slug} category={skill.category} />
        </div>
        <span className="font-mono text-[10.5px] text-muted group-hover:text-bg/60">{catNo(skill.no)}</span>
        <h3 className="min-w-0 truncate text-[13.5px] font-medium tracking-tight">
          <Link href={href} prefetch={priority ? true : undefined} className="after:absolute after:inset-0">
            {skill.title}
          </Link>
        </h3>
        <span className="meta hidden truncate group-hover:text-bg/60 md:block">{cat.name}</span>
        <span className="hidden truncate font-mono text-[10.5px] text-muted group-hover:text-bg/60 md:block">{skill.tools.slice(0, 2).join(" · ")}</span>
        <span className="flex items-center gap-4">
          {owned ? <span className="meta group-hover:text-bg">Owned</span> : <><span className="font-mono text-[11px]">{PRICE_LABEL}</span><AddToCartIcon slug={skill.slug} title={skill.title} /></>}
        </span>
      </article>
    );

  const feature = layout === "feature";
  return (
    <article className={cn("group relative flex bg-bg-elev", feature ? "flex-col md:flex-row" : "flex-col")} data-testid="skill-card">
      <div className={cn("relative overflow-hidden border-b border-border", feature && "md:w-[58%] md:border-b-0 md:border-r")}>
        <SkillCover slug={skill.slug} category={skill.category} label={`${skill.title} cover`} className="transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
        <span className="absolute left-2 top-2 bg-bg-elev px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]">{categoryCode[skill.category]}</span>
        {isNew && <span className="absolute right-2 top-2 bg-fg px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-bg">New</span>}
        {!owned && (
          <div className="absolute inset-x-2 bottom-2 z-10 flex translate-y-1 justify-end opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
            <span className="bg-fg px-2.5 py-1.5 text-bg">
              <AddToCartIcon slug={skill.slug} title={skill.title} className="text-bg" />
            </span>
          </div>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col", feature ? "p-5 md:p-6" : "p-3.5")}>
        <div className="flex items-baseline justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.07em] text-muted">
          <span>
            {figNo(skill.no)} · {levelLabel[skill.level]}
          </span>
          <span className="text-fg">{owned ? "Owned" : PRICE_LABEL}</span>
        </div>
        <h3 className={cn("mt-2 font-medium leading-[1.2] tracking-[-0.015em]", feature ? "text-2xl tracking-[-0.03em]" : "text-[14.5px]")}>
          <Link href={href} prefetch={priority ? true : undefined} className="after:absolute after:inset-0 focus-visible:outline-none group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[3px]">
            {skill.title}
          </Link>
        </h3>
        <p className={cn("mt-1.5 text-muted", feature ? "text-[14px] leading-relaxed" : "line-clamp-2 text-[12.5px] leading-[1.45]")}>{skill.tagline}</p>
        <div className="mt-auto flex items-baseline justify-between gap-2 pt-3 font-mono text-[10px] text-muted">
          <span className="truncate">{skill.source === "community" ? `by ${skill.author}` : skill.tools.slice(0, 3).join(" · ")}</span>
          {rating && <span className="shrink-0 text-fg">{rating}</span>}
        </div>
      </div>
    </article>
  );
}

export function SkillGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", className)}>{children}</div>;
}

export function SkillCardSkeleton() {
  return <div className="skeleton aspect-[4/5]" />;
}
