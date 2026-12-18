"use client";

import Link from "next/link";
import { categoryBySlug } from "@/content/categories";
import type { SkillSummary } from "@/lib/skill-types";
import type { SkillStats } from "@/lib/search";
import { useLocale } from "@/i18n/locale";
import { cn, levelLabel } from "@/lib/utils";
import { catNo } from "@/lib/format";
import { SkillArt, ToolLogo, primaryTool } from "@/components/skill-art";
import { AddToCartIcon } from "./cart-buttons";

/** Marketplace card: large preview of the real output, tool logo, title, measured result, price. */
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
  const { t, price } = useLocale();
  const priceLabel = price("skill");
  const isNew = Date.parse(skill.publishedAt) > Date.parse("2026-11-15");
  const rating = stats && stats.reviews > 0 ? `★ ${stats.rating.toFixed(1)} · ${stats.reviews}` : null;
  const href = `/skills/${skill.slug}`;

  if (layout === "list")
    return (
      <article className="group lift relative grid grid-cols-[5.5rem_1fr_auto] items-center gap-4 rounded-2xl border border-border bg-bg-elev p-2.5 pr-4 md:grid-cols-[5.5rem_4.5rem_2fr_1.2fr_auto]" data-testid="skill-card">
        <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="thumb" className="overflow-hidden rounded-xl border border-border" />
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
          {t(`cat.${skill.category}`)} · {levelLabel[skill.level]}
        </span>
        <span className="flex items-center gap-4">
          {owned ? <span className="meta text-fg">{t("common.owned")}</span> : <><span className="text-[12.5px] font-medium tabular-nums" suppressHydrationWarning>{priceLabel}</span><AddToCartIcon slug={skill.slug} title={skill.title} /></>}
        </span>
      </article>
    );

  const thumb = skill.proof?.thumb;
  const stat = skill.proof?.stat;
  const tool = primaryTool(skill.tools, skill.category, skill.title);
  return (
    <article className="card-cv group relative flex min-w-0 flex-col" style={{ ["--i" as string]: index }} data-testid="skill-card">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] border border-border/80 bg-bg-sunken shadow-[0_1px_2px_rgba(15,15,20,0.04)] transition-[border-color,box-shadow] duration-300 group-hover:border-fg/15 group-hover:shadow-[0_18px_40px_-18px_rgba(15,15,20,0.28)]">
        {thumb ? (
          // eslint-disable-next-line @next/next/no-img-element -- pre-sized static proof asset
          <img
            src={skill.proof?.card ?? thumb.src}
            width={skill.proof?.card ? 720 : thumb.width}
            height={skill.proof?.card ? 450 : thumb.height}
            alt={thumb.alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <SkillArt slug={skill.slug} category={skill.category} tools={skill.tools} title={skill.title} size="card" proof={skill.proof} className="size-full [&>svg]:h-full" />
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2.5">
          {skill.proof ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-emerald-700 shadow-sm backdrop-blur">
              <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              {t("common.tested")}
            </span>
          ) : (
            <span />
          )}
          {skill.trending ? (
            <span className="rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-medium text-orange-700 shadow-sm backdrop-blur">{t("common.trending")}</span>
          ) : (
            isNew && <span className="rounded-full bg-fg px-2 py-0.5 text-[11px] font-medium text-bg">{t("common.new")}</span>
          )}
        </div>
        {!owned && (
          <div className="absolute bottom-2.5 right-2.5 z-10 translate-y-1 opacity-0 transition-all duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
            <span className="block rounded-full bg-fg px-3 py-1.5 text-bg shadow-lg">
              <AddToCartIcon slug={skill.slug} title={skill.title} className="text-bg" />
            </span>
          </div>
        )}
      </div>
      <div className="mt-3 flex items-start gap-2.5">
        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-[10px] border border-border bg-bg-elev p-1.5 text-fg shadow-sm" title={tool.name}>
          <ToolLogo icon={tool.icon} name={tool.name || cat.name} className="size-full" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[14.5px] font-medium leading-snug tracking-[-0.01em]">
            <Link href={href} prefetch={priority ? true : undefined} className="after:absolute after:inset-0 focus-visible:outline-none">
              {skill.title}
            </Link>
          </h3>
          <p className="truncate text-[12.5px] text-muted">
            {stat ? (
              <>
                <span className="text-fg-soft">{stat.label}:</span> {stat.value}
              </>
            ) : rating ? (
              rating
            ) : skill.source === "community" ? (
              t("common.by", { name: skill.author })
            ) : (
              skill.tagline
            )}
          </p>
        </div>
        <span className={cn("mt-0.5 shrink-0 rounded-full px-2.5 py-0.5 text-[12.5px] font-medium tabular-nums", owned ? "bg-bg-sunken text-muted" : "bg-bg-sunken text-fg")} suppressHydrationWarning>{owned ? t("common.owned") : priceLabel}</span>
      </div>
    </article>
  );
}

export function SkillGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", className)}>{children}</div>;
}

export function SkillCardSkeleton() {
  return <div className="skeleton aspect-[4/5] rounded-[1.25rem]" />;
}
