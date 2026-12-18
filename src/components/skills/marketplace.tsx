"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/content/categories";
import { SkillCard, SkillGrid } from "./skill-card";
import { KitBanner } from "./kits";
import { filterSkills, filtersToParams, paramsToFilters, type Filters, type SortKey } from "@/lib/search";
import type { CategorySlug, SkillSummary } from "@/lib/skill-types";
import { useCommunitySkills, useOwned, useStats } from "@/lib/client-data";
import { cn, levelLabel } from "@/lib/utils";
import { categoryCode } from "@/lib/format";

const PAGE = 24;
const sorts: { key: SortKey; label: string }[] = [
  { key: "relevance", label: "Recommended" },
  { key: "popular", label: "Best selling" },
  { key: "rating", label: "Top rated" },
  { key: "newest", label: "Newest" },
  { key: "az", label: "A–Z" },
];

export function Marketplace({ skills: staticSkills, tools, lockedCategory }: { skills: SkillSummary[]; tools: { name: string; count: number }[]; lockedCategory?: string }) {
  const params = useSearchParams();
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
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[14rem_1fr]">
      {/* ── Sidebar index ── */}
      <aside className="hidden lg:block" aria-label="Filters">
        <div className="no-scrollbar sticky top-[4.25rem] max-h-[calc(100dvh-5rem)] space-y-7 overflow-y-auto pb-10">
          {!lockedCategory && (
            <Group title="Index">
              <IndexRow on={!activeCat} onClick={() => setCat(null)} code="ALL" label="Everything" count={counts.total} />
              {categories.filter((c) => (counts.by.get(c.slug) ?? 0) > 0).map((c) => (
                <IndexRow key={c.slug} on={activeCat === c.slug} onClick={() => setCat(activeCat === c.slug ? null : c.slug)} code={categoryCode[c.slug]} color={c.colors[0]} label={c.name} count={counts.by.get(c.slug) ?? 0} />
              ))}
            </Group>
          )}
          <Group title="Level">
            <IndexRow on={!f.levels.length} onClick={() => setF((p) => ({ ...p, levels: [] }))} label="Any level" radio />
            {(["beginner", "intermediate", "advanced"] as const).map((l) => (
              <IndexRow key={l} on={f.levels[0] === l} onClick={() => setF((p) => ({ ...p, levels: p.levels[0] === l ? [] : [l] }))} label={levelLabel[l]} count={skills.filter((s) => s.level === l).length} radio />
            ))}
          </Group>
          <Group title="Made by">
            {(["all", "official", "community"] as const).map((s) => (
              <IndexRow key={s} on={f.source === s} onClick={() => setF((p) => ({ ...p, source: s }))} label={s === "all" ? "Everyone" : s === "official" ? "SkillList Studio" : "Community"} radio />
            ))}
          </Group>
          <Group title="Tools">
            {tools.slice(0, 10).map((t) => (
              <IndexRow key={t.name} on={f.tools[0] === t.name} onClick={() => setF((p) => ({ ...p, tools: p.tools[0] === t.name ? [] : [t.name] }))} label={t.name} count={t.count} />
            ))}
            <select
              value={tools.slice(0, 10).some((t) => t.name === f.tools[0]) ? "" : (f.tools[0] ?? "")}
              onChange={(e) => setF((p) => ({ ...p, tools: e.target.value ? [e.target.value] : [] }))}
              className="mt-1 w-full border border-border bg-bg-elev px-1.5 py-1 text-[12px] text-muted outline-none focus:border-fg"
              aria-label="More tools"
            >
              <option value="">More tools…</option>
              {tools.slice(10).map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name} ({t.count})
                </option>
              ))}
            </select>
          </Group>
          {(filtered || activeCat) && (
            <button onClick={() => setF((p) => ({ ...p, levels: [], tools: [], source: "all", categories: [] }))} className="meta underline underline-offset-4 hover:text-fg">
              Reset all filters
            </button>
          )}
        </div>
      </aside>

      {/* ── Results ── */}
      <div className="min-w-0">
        <div className="sticky top-12 z-20 -mx-4 bg-bg px-4 py-3 md:-mx-7 md:px-7 lg:mx-0 lg:px-0">
          <div className="flex items-center gap-3">
            <label className="relative flex h-11 flex-1 items-center rounded-xl border border-border bg-bg-elev shadow-sm transition-colors focus-within:border-fg">
              <span className="sr-only">Search skills</span>
              <svg viewBox="0 0 20 20" className="ml-3.5 size-4 shrink-0 text-muted" aria-hidden>
                <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              <input
                value={f.q}
                onChange={(e) => setF((p) => ({ ...p, q: e.target.value }))}
                placeholder={`Search ${counts.total} skills — “CV”, “SEO audit”, “Blender”, “n8n”…`}
                className="h-full w-full bg-transparent px-2.5 text-[14px] outline-none placeholder:text-muted"
                data-testid="marketplace-search"
                type="search"
                autoComplete="off"
              />
              {f.q && (
                <button onClick={() => setF((p) => ({ ...p, q: "" }))} className="meta pr-3 hover:text-fg" aria-label="Clear search">
                  Clear
                </button>
              )}
            </label>
            <div className="hidden items-center gap-4 text-[12.5px] sm:flex">
              <label className="flex items-center gap-1.5 text-muted">
                Sort
                <select value={f.sort} onChange={(e) => setF((p) => ({ ...p, sort: e.target.value as SortKey }))} className="cursor-pointer appearance-none bg-transparent text-fg underline decoration-border underline-offset-4 outline-none [field-sizing:content] hover:decoration-fg" data-testid="sort">
                  {sorts.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex rounded-lg border border-border p-0.5">
                {(["grid", "list"] as const).map((l) => (
                  <button key={l} onClick={() => setLayout(l)} aria-pressed={layout === l} className={cn("rounded-md px-2.5 py-1 text-[12px] capitalize", layout === l ? "bg-fg text-bg" : "text-muted hover:text-fg")}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {!lockedCategory && (
            <div className="no-scrollbar -mx-4 mt-2.5 flex gap-1.5 overflow-x-auto px-4 lg:hidden" role="group" aria-label="Category">
              <Chip on={!activeCat} onClick={() => setCat(null)} label={`All (${counts.total})`}>
                All <sup>{counts.total}</sup>
              </Chip>
              {categories.filter((c) => (counts.by.get(c.slug) ?? 0) > 0).map((c) => (
                <Chip key={c.slug} on={activeCat === c.slug} onClick={() => setCat(activeCat === c.slug ? null : c.slug)} label={`${c.name} (${counts.by.get(c.slug) ?? 0})`}>
                  {c.name} <sup>{counts.by.get(c.slug) ?? 0}</sup>
                </Chip>
              ))}
            </div>
          )}
          <div className="mt-3 flex items-baseline justify-between gap-3 text-[13px] text-muted">
            <span aria-live="polite" data-testid="result-count" className="font-medium text-fg">
              {results.length} {results.length === 1 ? "skill" : "skills"}
              {f.q && <span className="font-normal text-muted"> for “{f.q}”</span>}
            </span>
            <span className="hidden md:inline">{activeCat ? categories.find((c) => c.slug === activeCat)?.short : lockedCategory ? "" : "All crafts"}</span>
          </div>
        </div>

        <div className="mt-5">
          {results.length === 0 ? (
            <div className="border border-border bg-bg-elev px-6 py-20 text-center">
              <div className="meta">No match</div>
              <p className="mt-3 text-2xl tracking-[-0.03em]">Nothing yet for “{f.q || "these filters"}”.</p>
              <p className="mx-auto mt-2 max-w-md text-[13px] text-muted">Try fewer filters or other words — or write this skill in the Workshop and sell it.</p>
              <div className="mt-6 flex justify-center gap-5 text-[13px]">
                <button onClick={() => setF(paramsToFilters(new URLSearchParams()))} className="underline underline-offset-4">
                  Reset filters
                </button>
                <a href={`/workshop/new${f.q ? `?title=${encodeURIComponent(f.q)}` : ""}`} className="underline underline-offset-4">
                  Create this skill
                </a>
              </div>
            </div>
          ) : (
            <>
              {featured.length > 0 && (
                <section className="mb-12" aria-label="Editor’s selection">
                  <div className="mb-3 flex items-baseline justify-between">
                    <h2 className="meta text-fg">Editor’s selection</h2>
                    <span className="meta">Vol. 01</span>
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
            <div ref={sentinel} className="mt-8 text-center">
              <button onClick={() => setLimit((l) => l + PAGE)} className="meta underline underline-offset-4 hover:text-fg">
                Load more — {rest.length - limit} left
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
      <div className="mb-1.5 px-2 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{title}</div>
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
      className={cn("flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] transition-colors", on ? "bg-fg font-medium text-bg" : "text-fg-soft hover:bg-bg-sunken hover:text-fg")}
    >
      {radio && <span className={cn("size-1.5 shrink-0 rounded-full", on ? "bg-bg" : "bg-border-strong")} aria-hidden />}
      {color && <span className="size-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden />}
      <span className="truncate">{label}</span>
      {count !== undefined && <span className={cn("ml-auto text-[11.5px] tabular-nums", on ? "text-bg/70" : "text-muted")}>{count}</span>}
    </button>
  );
}

function Chip({ on, onClick, children, label }: { on: boolean; onClick: () => void; children: React.ReactNode; label: string }) {
  return (
    <button type="button" aria-pressed={on} aria-label={label} onClick={onClick} className={cn("shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-[12.5px] [&_sup]:ml-0.5 [&_sup]:text-[9px] [&_sup]:opacity-60", on ? "border-fg bg-fg text-bg" : "border-border bg-bg-elev text-fg-soft")}>
      {children}
    </button>
  );
}
