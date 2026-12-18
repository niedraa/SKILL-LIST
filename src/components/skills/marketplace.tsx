"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/content/categories";
import { SkillCard, SkillGrid } from "./skill-card";
import { KitBanner } from "./kits";
import { filterSkills, filtersToParams, paramsToFilters, type Filters, type SortKey } from "@/lib/search";
import type { CategorySlug, SkillSummary } from "@/lib/skill-types";
import { useCommunitySkills, useOwned, useStats } from "@/lib/client-data";
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/locale";
import { categoryCode } from "@/lib/format";

const PAGE = 24;
const sorts: SortKey[] = ["relevance", "popular", "rating", "newest", "az"];

export function Marketplace({ skills: staticSkills, tools, lockedCategory }: { skills: SkillSummary[]; tools: { name: string; count: number }[]; lockedCategory?: string }) {
  const params = useSearchParams();
  const { t } = useLocale();
  const catName = (slug: string) => t(`cat.${slug}`);
  const community = useCommunitySkills();
  // The catalogue page is a static file; approved Workshop skills are merged in at runtime.
  const skills = useMemo(() => {
    const known = new Set(staticSkills.map((s) => s.slug));
    const extra = community.filter((s) => !known.has(s.slug) && (!lockedCategory || s.category === lockedCategory));
    return extra.length ? [...staticSkills, ...extra] : staticSkills;
  }, [staticSkills, community, lockedCategory]);
  const [f, setF] = useState<Filters>(() => paramsToFilters(params));
  const [limit, setLimit] = useState(PAGE);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const stats = useStats();
  const owned = useOwned();
  const q = useDeferredValue(f.q);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const p = filtersToParams(f);
    if (lockedCategory) p.delete("category");
    const qs = p.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    if (url !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(null, "", url);
  }, [f, lockedCategory]);

  const [limitKey, setLimitKey] = useState(f);
  if (limitKey !== f) {
    setLimitKey(f);
    setLimit(PAGE);
  }

  const effective = useMemo(() => ({ ...f, q, categories: lockedCategory ? [lockedCategory as CategorySlug] : f.categories }), [f, q, lockedCategory]);
  const results = useMemo(() => filterSkills(skills, effective, stats), [skills, effective, stats]);
  const counts = useMemo(() => {
    const base = filterSkills(skills, { ...effective, categories: [] }, stats);
    const m = new Map<string, number>();
    for (const s of base) m.set(s.category, (m.get(s.category) ?? 0) + 1);
    return { total: base.length, by: m };
  }, [skills, effective, stats]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setLimit((l) => l + PAGE), { rootMargin: "900px" });
    io.observe(el);
    return () => io.disconnect();
  }, [results.length]);

  const activeCat = f.categories[0] ?? null;
  const setCat = (c: CategorySlug | null) => setF((p) => ({ ...p, categories: c ? [c] : [] }));
  const filtered = f.levels.length > 0 || f.tools.length > 0 || f.source !== "all";
  const pristine = !lockedCategory && !f.q && !activeCat && !filtered && f.sort === "relevance";
  // The catalogue starts straight with the grid: no editorial block or kits in front of the skills.
  const featured: SkillSummary[] = [];
  const rest = pristine ? results.filter((s) => !featured.includes(s)) : results;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[14.5rem_1fr]">
      {/* ── Sidebar index ── */}
      <aside className="hidden lg:block" aria-label={t("market.filters")}>
        <div className="no-scrollbar sticky top-[4.75rem] max-h-[calc(100dvh-5.5rem)] space-y-8 overflow-y-auto pb-10 pt-3">
          {!lockedCategory && (
            <Group title={t("market.group.index")}>
              <IndexRow on={!activeCat} onClick={() => setCat(null)} code="ALL" label={t("market.everything")} count={counts.total} />
              {categories.filter((c) => (counts.by.get(c.slug) ?? 0) > 0).map((c) => (
                <IndexRow key={c.slug} on={activeCat === c.slug} onClick={() => setCat(activeCat === c.slug ? null : c.slug)} code={categoryCode[c.slug]} color={c.colors[0]} label={catName(c.slug)} count={counts.by.get(c.slug) ?? 0} />
              ))}
            </Group>
          )}
          <Group title={t("market.group.level")}>
            <IndexRow on={!f.levels.length} onClick={() => setF((p) => ({ ...p, levels: [] }))} label={t("market.level.any")} radio />
            {(["beginner", "intermediate", "advanced"] as const).map((l) => (
              <IndexRow key={l} on={f.levels[0] === l} onClick={() => setF((p) => ({ ...p, levels: p.levels[0] === l ? [] : [l] }))} label={t(`market.level.${l}`)} count={skills.filter((s) => s.level === l).length} radio />
            ))}
          </Group>
          <Group title={t("market.group.madeBy")}>
            {(["all", "official", "community"] as const).map((s) => (
              <IndexRow key={s} on={f.source === s} onClick={() => setF((p) => ({ ...p, source: s }))} label={t(`market.source.${s}`)} radio />
            ))}
          </Group>
          <Group title={t("market.group.tools")}>
            {tools.slice(0, 10).map((t) => (
              <IndexRow key={t.name} on={f.tools[0] === t.name} onClick={() => setF((p) => ({ ...p, tools: p.tools[0] === t.name ? [] : [t.name] }))} label={t.name} count={t.count} />
            ))}
            <select
              value={tools.slice(0, 10).some((t) => t.name === f.tools[0]) ? "" : (f.tools[0] ?? "")}
              onChange={(e) => setF((p) => ({ ...p, tools: e.target.value ? [e.target.value] : [] }))}
              className="mt-1.5 h-9 w-full cursor-pointer rounded-xl border border-border bg-bg-elev px-3 text-[12.5px] text-muted shadow-sm outline-none transition-colors focus:border-fg/40"
              aria-label={t("market.moreTools")}
            >
              <option value="">{t("market.moreTools")}</option>
              {tools.slice(10).map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name} ({t.count})
                </option>
              ))}
            </select>
          </Group>
          {(filtered || activeCat) && (
            <button onClick={() => setF((p) => ({ ...p, levels: [], tools: [], source: "all", categories: [] }))} className="ml-2 rounded-full px-3 py-1.5 text-[12.5px] font-medium text-muted transition-colors hover:bg-bg-sunken hover:text-fg">
              {t("market.resetAll")}
            </button>
          )}
        </div>
      </aside>

      {/* ── Results ── */}
      <div className="min-w-0">
        <div className="sticky top-12 z-20 -mx-4 bg-bg/90 px-4 py-3 backdrop-blur-md md:-mx-7 md:px-7 lg:mx-0 lg:px-0">
          <div className="flex items-center gap-3">
            <label className="relative flex h-11 flex-1 items-center rounded-xl border border-border bg-bg-elev shadow-sm transition-[border-color,box-shadow] focus-within:border-fg/30 focus-within:ring-4 focus-within:ring-fg/5">
              <span className="sr-only">{t("market.searchLabel")}</span>
              <svg viewBox="0 0 20 20" className="ml-3.5 size-4 shrink-0 text-muted" aria-hidden>
                <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              <input
                value={f.q}
                onChange={(e) => setF((p) => ({ ...p, q: e.target.value }))}
                placeholder={t("market.searchPlaceholder", { n: counts.total })}
                className="h-full w-full bg-transparent px-2.5 text-[14px] outline-none placeholder:text-muted"
                data-testid="marketplace-search"
                type="search"
                autoComplete="off"
              />
              {f.q && (
                <button onClick={() => setF((p) => ({ ...p, q: "" }))} className="mr-2 rounded-full bg-bg-sunken px-2.5 py-1 text-[12px] font-medium text-muted hover:text-fg" aria-label={t("market.clearSearch")}>
                  {t("market.clear")}
                </button>
              )}
            </label>
            <div className="hidden items-center gap-4 text-[12.5px] sm:flex">
              <label className="flex h-11 items-center gap-1.5 rounded-xl border border-border bg-bg-elev px-3.5 text-muted shadow-sm">
                {t("market.sort.label")}
                <select value={f.sort} onChange={(e) => setF((p) => ({ ...p, sort: e.target.value as SortKey }))} className="cursor-pointer appearance-none bg-transparent font-medium text-fg outline-none [field-sizing:content]" data-testid="sort">
                  {sorts.map((s) => (
                    <option key={s} value={s}>
                      {t(`market.sort.${s}`)}
                    </option>
                  ))}
                </select>
                <svg viewBox="0 0 12 12" className="size-2.5 text-muted" aria-hidden>
                  <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </label>
              <div className="flex h-11 items-center rounded-full bg-bg-sunken p-1">
                {(["grid", "list"] as const).map((l) => (
                  <button key={l} onClick={() => setLayout(l)} aria-pressed={layout === l} className={cn("h-full rounded-full px-3.5 text-[12.5px] font-medium transition-all", layout === l ? "bg-bg-elev text-fg shadow-sm" : "text-muted hover:text-fg")}>
                    {t(`market.layout.${l}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {!lockedCategory && (
            <div className="no-scrollbar -mx-4 mt-2.5 flex gap-1.5 overflow-x-auto px-4 lg:hidden" role="group" aria-label={t("market.category")}>
              <Chip on={!activeCat} onClick={() => setCat(null)} label={`${t("market.all")} (${counts.total})`}>
                {t("market.all")} <sup>{counts.total}</sup>
              </Chip>
              {categories.filter((c) => (counts.by.get(c.slug) ?? 0) > 0).map((c) => (
                <Chip key={c.slug} on={activeCat === c.slug} onClick={() => setCat(activeCat === c.slug ? null : c.slug)} label={`${catName(c.slug)} (${counts.by.get(c.slug) ?? 0})`}>
                  {catName(c.slug)} <sup>{counts.by.get(c.slug) ?? 0}</sup>
                </Chip>
              ))}
            </div>
          )}
          <div className="mt-3 flex items-baseline justify-between gap-3 text-[13px] text-muted">
            <span aria-live="polite" data-testid="result-count" className="font-medium text-fg">
              {t("market.count", { n: results.length })}
              {f.q && <span className="font-normal text-muted"> {t("market.forQuery", { q: f.q })}</span>}
            </span>
            <span className="hidden md:inline">{activeCat ? t(`cat.${activeCat}_short`) : lockedCategory ? "" : t("market.allCrafts")}</span>
          </div>
        </div>

        <div className="mt-5">
          {results.length === 0 ? (
            <div className="card-soft px-6 py-20 text-center">
              <div className="eyebrow">{t("market.noMatch")}</div>
              <p className="mt-3 text-2xl font-semibold tracking-[-0.03em]">{t("market.nothingFor", { q: f.q || t("market.theseFilters") })}</p>
              <p className="mx-auto mt-2 max-w-md text-[13.5px] text-muted">{t("market.tryFewer")}</p>
              <div className="mt-7 flex justify-center gap-2.5 text-[13px]">
                <button onClick={() => setF(paramsToFilters(new URLSearchParams()))} className="h-10 rounded-full border border-border bg-bg-elev px-5 font-medium shadow-sm hover:border-fg/30">
                  {t("market.resetFilters")}
                </button>
                <a href={`/workshop/new${f.q ? `?title=${encodeURIComponent(f.q)}` : ""}`} className="inline-flex h-10 items-center rounded-full bg-fg px-5 font-medium text-bg hover:opacity-90">
                  {t("market.createSkill")}
                </a>
              </div>
            </div>
          ) : (
            <>
              {featured.length > 0 && (
                <section className="mb-12" aria-label={t("market.editors")}>
                  <div className="mb-3">
                    <h2 className="eyebrow">{t("market.editors")}</h2>
                  </div>
                  <div className="grid gap-5 xl:grid-cols-2">
                    {featured.map((s) => (
                      <SkillCard key={s.slug} skill={s} stats={stats[s.slug]} owned={owned.has(s.slug)} layout="feature" priority />
                    ))}
                  </div>
                </section>
              )}
              {(activeCat ?? lockedCategory) && !f.q && <KitBanner category={(activeCat ?? lockedCategory)!} skills={skills} />}
              {layout === "grid" ? (
                <SkillGrid>
                  {rest.slice(0, limit).map((s, i) => (
                    <SkillCard key={s.slug} skill={s} stats={stats[s.slug]} owned={owned.has(s.slug)} priority={i < 8} index={i % 4} />
                  ))}
                </SkillGrid>
              ) : (
                <div className="grid gap-2.5">
                  {rest.slice(0, limit).map((s) => (
                    <SkillCard key={s.slug} skill={s} stats={stats[s.slug]} owned={owned.has(s.slug)} layout="list" />
                  ))}
                </div>
              )}
            </>
          )}
          {limit < rest.length && (
            <div ref={sentinel} className="mt-10 text-center">
              <button onClick={() => setLimit((l) => l + PAGE)} className="h-10 rounded-full border border-border bg-bg-elev px-5 text-[13px] font-medium shadow-sm hover:border-fg/30">
                {t("market.loadMore", { n: rest.length - limit })}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">{title}</div>
      <div className="grid gap-0.5">{children}</div>
    </div>
  );
}

function IndexRow({ on, onClick, label, count, code, radio, color }: { on: boolean; onClick: () => void; label: string; count?: number; code?: string; radio?: boolean; color?: string }) {
  return (
    <button
      type="button"
      role={radio ? "radio" : undefined}
      aria-checked={radio ? on : undefined}
      aria-pressed={radio ? undefined : on}
      aria-label={count !== undefined ? `${label} (${count})` : label}
      onClick={onClick}
      data-code={code}
      className={cn(
        "flex items-center gap-2.5 rounded-xl border px-3 py-[7px] text-left text-[13px] transition-colors",
        on ? "border-border bg-bg-elev font-medium text-fg shadow-sm" : "border-transparent text-fg-soft hover:bg-bg-sunken hover:text-fg",
      )}
    >
      {radio && (
        <span className={cn("grid size-3.5 shrink-0 place-items-center rounded-full border", on ? "border-fg" : "border-border")} aria-hidden>
          {on && <span className="size-1.5 rounded-full bg-fg" />}
        </span>
      )}
      {color && <span className="size-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden />}
      <span className="truncate">{label}</span>
      {count !== undefined && <span className="ml-auto text-[11.5px] tabular-nums text-muted">{count}</span>}
    </button>
  );
}

function Chip({ on, onClick, children, label }: { on: boolean; onClick: () => void; children: React.ReactNode; label: string }) {
  return (
    <button type="button" aria-pressed={on} aria-label={label} onClick={onClick} className={cn("shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors [&_sup]:ml-0.5 [&_sup]:text-[9px] [&_sup]:opacity-60", on ? "border-fg bg-fg text-bg" : "border-border bg-bg-elev text-fg-soft shadow-sm")}>
      {children}
    </button>
  );
}
