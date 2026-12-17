"use client";

import Link from "next/link";
import { categoryBySlug } from "@/content/categories";
import type { SkillSummary } from "@/lib/skill-types";
import type { SkillStats } from "@/lib/search";
import { PRICE_LABEL } from "@/lib/config";
import { cn, levelLabel } from "@/lib/utils";
import { catNo, figNo } from "@/lib/format";
import { SkillArt, ToolChips } from "@/components/skill-art";
import { AddToCartIcon } from "./cart-buttons";

/** Catalogue card: illustrated plate, caption strip, title, tagline, tool logos, price. */
export function SkillCard({
  skill,
  stats,
  owned,
  layout = "grid",
  priority,
  index = 0,
}: {
  skill: SkillSummary;
  stats?: SkillStats;
  owned?: boolean;
  layout?: "grid" | "list" | "feature";
  priority?: boolean;
  index?: number;
}) {
  const cat = categoryBySlug[skill.category];
  const isNew = Date.parse(skill.publishedAt) > Date.parse("2026-11-15");
  const rating = stats && stats.reviews > 0 ? `★ ${stats.rating.toFixed(1)} · ${stats.reviews}` : null;
  const href = `/skills/${skill.slug}`;

  if (layout === "list")
    return (
      <article className="group lift relative grid grid-cols-[5.5rem_1fr_auto] items-center gap-4 border border-border bg-bg-elev p-2.5 pr-4 md:grid-cols-[5.5rem_4.5rem_2fr_1.2fr_auto]" data-testid="skill-card">
        <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="thumb" className="border border-border" />
        <span className="hidden font-mono text-[10.5px] text-muted md:block">{catNo(skill.no)}</span>
        <div className="min-w-0">
          <h3 className="truncate text-[14.5px] font-medium tracking-tight">
            <Link href={href} prefetch={priority ? true : undefined} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
              {skill.title}
            </Link>
          </h3>
          <p className="truncate text-[12.5px] text-muted">{skill.tagline}</p>
        </div>
        <span className="meta hidden truncate md:block">
          {cat.name} · {levelLabel[skill.level]}
        </span>
        <span className="flex items-center gap-4">
          {owned ? <span className="meta text-fg">Owned</span> : <><span className="font-mono text-[11.5px]">{PRICE_LABEL}</span><AddToCartIcon slug={skill.slug} title={skill.title} /></>}
        </span>
      </article>
    );

  const feature = layout === "feature";
  return (
    <article
      className={cn("group lift reveal relative flex border border-border bg-bg-elev", feature ? "flex-col md:flex-row" : "flex-col")}
      style={{ ["--i" as string]: index }}
      data-testid="skill-card"
    >
      <div className={cn("relative border-b border-border", feature && "md:flex md:w-[56%] md:items-center md:border-b-0 md:border-r md:bg-[var(--card,#fbfaf6)]")}>
        <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="card" proof={skill.proof} className={feature ? "w-full" : undefined} />
        <div className="absolute left-2.5 top-2.5 z-[4] flex gap-1">
          <span className="border border-fg bg-bg-elev px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]">{figNo(skill.no)}</span>
          {isNew && <span className="bg-fg px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-bg">New</span>}
        </div>
        {!owned && (
          <div className="absolute bottom-2.5 left-2.5 z-10 translate-y-1 opacity-0 transition-all duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
            <span className="block bg-fg px-2.5 py-1.5 text-bg">
              <AddToCartIcon slug={skill.slug} title={skill.title} className="text-bg" />
            </span>
          </div>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col", feature ? "p-6 md:p-8" : "p-4")}>
        <div className="flex items-baseline justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.07em] text-muted">
          <span className="truncate">
            {cat.name} · {levelLabel[skill.level]}
          </span>
          <span className="shrink-0 text-[11px] text-fg">{owned ? "Owned" : PRICE_LABEL}</span>
        </div>
        <h3 className={cn("mt-2.5 font-medium leading-[1.18] tracking-[-0.02em]", feature ? "text-[1.9rem] leading-[1.05] tracking-[-0.035em]" : "text-[16px]")}>
          <Link href={href} prefetch={priority ? true : undefined} className="after:absolute after:inset-0 focus-visible:outline-none group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {skill.title}
          </Link>
        </h3>
        <p className={cn("mt-2 text-muted", feature ? "max-w-md text-[15px] leading-relaxed" : "line-clamp-2 text-[13px] leading-[1.5]")}>{skill.tagline}</p>
        {skill.proof && (
          <p className={cn("mt-3 flex gap-2 border-l-2 border-fg pl-2.5 text-fg-soft", feature ? "text-[13px]" : "text-[12px] leading-snug")} data-testid="card-proof">
            <span className="line-clamp-2">
              <span className="mr-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted">Proof</span>
              {skill.proof.headline}
            </span>
          </p>
        )}
        <div className={cn("mt-auto flex items-center justify-between gap-3 border-t border-border", feature ? "pt-5" : "pt-3.5", "mt-5")}>
          <ToolChips tools={skill.tools} category={skill.category} max={feature ? 4 : 3} />
          {rating ? <span className="shrink-0 font-mono text-[10.5px]">{rating}</span> : skill.source === "community" ? <span className="shrink-0 truncate font-mono text-[10px] text-muted">by {skill.author}</span> : null}
        </div>
        {feature && (
          <span className="arrow-nudge mt-6 inline-flex items-center gap-2 text-[13px] font-medium">
            Open the skill <span className="arrow">→</span>
          </span>
        )}
      </div>
    </article>
  );
}

export function SkillGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4", className)}>{children}</div>;
}

export function SkillCardSkeleton() {
  return <div className="skeleton aspect-[4/5]" />;
}
