"use client";

import Link from "next/link";
import { Star, FileCode2, BadgeCheck, Users } from "lucide-react";
import { categoryBySlug } from "@/content/categories";
import { CategoryIcon } from "@/components/category-icon";
import type { SkillSummary } from "@/lib/skill-types";
import type { SkillStats } from "@/lib/search";
import { PRICE_LABEL } from "@/lib/config";
import { cn, levelLabel } from "@/lib/utils";
import { AddToCartIcon, WishlistButton } from "./cart-buttons";

export function SkillCard({ skill, stats, owned, layout = "grid", priority }: { skill: SkillSummary; stats?: SkillStats; owned?: boolean; layout?: "grid" | "list"; priority?: boolean }) {
  const cat = categoryBySlug[skill.category];
  const isNew = Date.parse(skill.publishedAt) > Date.parse("2026-11-15");
  return (
    <article
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "group relative flex overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-soft",
        layout === "grid" ? "flex-col" : "flex-row items-center gap-5",
      )}
      data-testid="skill-card"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(400px circle at var(--mx) var(--my), ${cat.colors[0]}14, transparent 50%)` }}
        aria-hidden
      />
      <div className={cn("flex items-start justify-between gap-3", layout === "list" && "shrink-0")}>
        <CategoryIcon slug={skill.category} boxed />
        {layout === "grid" && (
          <div className="flex items-center gap-1">
            {isNew && <span className="rounded-full bg-accent-2/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-2">New</span>}
            <WishlistButton slug={skill.slug} />
          </div>
        )}
      </div>
      <div className={cn("min-w-0", layout === "grid" ? "mt-4 flex-1" : "flex-1")}>
        <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-muted">
          <span>{cat.name}</span>
          <span aria-hidden>·</span>
          <span>{levelLabel[skill.level]}</span>
        </div>
        <h3 className="mt-1.5 text-[15px] font-semibold leading-snug tracking-tight">
          <Link href={`/skills/${skill.slug}`} prefetch={priority ? true : undefined} className="after:absolute after:inset-0 focus-visible:outline-none">
            {skill.title}
          </Link>
        </h3>
        <p className={cn("mt-1.5 text-sm leading-relaxed text-muted", layout === "grid" ? "line-clamp-2" : "line-clamp-1")}>{skill.tagline}</p>
        {layout === "grid" && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {skill.tools.slice(0, 3).map((t) => (
              <span key={t} className="rounded-md border border-border bg-bg-sunken/60 px-1.5 py-0.5 text-[11px] text-fg-soft">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className={cn("flex items-center gap-3", layout === "grid" ? "mt-5 border-t border-border pt-4" : "shrink-0")}>
        <div className="flex min-w-0 flex-1 items-center gap-3 text-xs text-muted">
          {stats && stats.reviews > 0 ? (
            <span className="flex items-center gap-1 text-fg-soft">
              <Star className="size-3.5 fill-amber-400 text-amber-400" /> {stats.rating.toFixed(1)}
              <span className="text-muted">({stats.reviews})</span>
            </span>
          ) : null}
          <span className="flex items-center gap-1" title={`${skill.fileCount} file(s) in the package`}>
            <FileCode2 className="size-3.5" /> {skill.fileCount}
          </span>
          {stats && stats.sales > 0 && (
            <span className="flex items-center gap-1">
              <Users className="size-3.5" /> {stats.sales}
            </span>
          )}
          {skill.source === "community" && (
            <span className="flex items-center gap-1 truncate" title={`By ${skill.author}`}>
              <BadgeCheck className="size-3.5 text-accent-2" /> <span className="truncate">{skill.author}</span>
            </span>
          )}
        </div>
        {owned ? (
          <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">Owned</span>
        ) : (
          <>
            <span className="text-sm font-semibold tabular-nums">{PRICE_LABEL}</span>
            <AddToCartIcon slug={skill.slug} title={skill.title} />
          </>
        )}
      </div>
    </article>
  );
}

export function SkillCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border p-5">
      <div className="skeleton size-10" />
      <div className="skeleton mt-4 h-3 w-24" />
      <div className="skeleton mt-3 h-4 w-3/4" />
      <div className="skeleton mt-2 h-3 w-full" />
      <div className="skeleton mt-6 h-8 w-full" />
    </div>
  );
}
