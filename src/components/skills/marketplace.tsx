"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { categories } from "@/content/categories";
import { CategoryIcon } from "@/components/category-icon";
import { SkillCard } from "./skill-card";
import { filterSkills, filtersToParams, paramsToFilters, type Filters, type SortKey } from "@/lib/search";
import type { SkillSummary } from "@/lib/skill-types";
import { useOwned, useStats } from "@/lib/client-data";
import { cn, levelLabel, pluralize } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const PAGE = 24;
const sorts: { key: SortKey; label: string }[] = [
  { key: "relevance", label: "Recommended" },
  { key: "popular", label: "Best selling" },
  { key: "rating", label: "Top rated" },
  { key: "newest", label: "Newest" },
  { key: "az", label: "A → Z" },
];

export function Marketplace({ skills, tools, lockedCategory }: { skills: SkillSummary[]; tools: { name: string; count: number }[]; lockedCategory?: string }) {
  const params = useSearchParams();
  const [f, setF] = useState<Filters>(() => paramsToFilters(params));
  const [limit, setLimit] = useState(PAGE);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [panel, setPanel] = useState(false);
  const stats = useStats();
  const owned = useOwned();
  const q = useDeferredValue(f.q);
  const sentinel = useRef<HTMLDivElement>(null);

  // URL ⇄ state sync (shallow, no server round-trip)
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

  const effective = useMemo(() => ({ ...f, q, categories: lockedCategory ? [lockedCategory as Filters["categories"][number]] : f.categories }), [f, q, lockedCategory]);
  const results = useMemo(() => filterSkills(skills, effective, stats), [skills, effective, stats]);

  // Infinite scroll
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setLimit((l) => l + PAGE), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, [results.length]);

  const toggle = <K extends "categories" | "tools" | "levels">(key: K, v: Filters[K][number]) =>
    setF((p) => {
      const arr = p[key] as string[];
      return { ...p, [key]: arr.includes(v as string) ? arr.filter((x) => x !== v) : [...arr, v] };
    });

  const activeChips = [
    ...(lockedCategory ? [] : f.categories.map((c) => ({ label: categories.find((x) => x.slug === c)?.name ?? c, clear: () => toggle("categories", c) }))),
    ...f.tools.map((t) => ({ label: t, clear: () => toggle("tools", t) })),
    ...f.levels.map((l) => ({ label: levelLabel[l], clear: () => toggle("levels", l) })),
    ...(f.source !== "all" ? [{ label: f.source === "official" ? "Official" : "Community", clear: () => setF((p) => ({ ...p, source: "all" })) }] : []),
  ];

  const sidebar = (
    <div className="space-y-8">
      {!lockedCategory && (
        <FilterGroup title="Category">
          {categories.map((c) => {
            const count = skills.filter((s) => s.category === c.slug).length;
            const on = f.categories.includes(c.slug);
            return (
              <Check key={c.slug} on={on} onClick={() => toggle("categories", c.slug)} count={count}>
                <CategoryIcon slug={c.slug} className="size-3.5" /> {c.name}
              </Check>
            );
          })}
        </FilterGroup>
      )}
      <FilterGroup title="Level">
        {(["beginner", "intermediate", "advanced"] as const).map((l) => (
          <Check key={l} on={f.levels.includes(l)} onClick={() => toggle("levels", l)} count={skills.filter((s) => s.level === l).length}>
            {levelLabel[l]}
          </Check>
        ))}
      </FilterGroup>
      <FilterGroup title="Source">
        {(["all", "official", "community"] as const).map((s) => (
          <Check key={s} on={f.source === s} radio onClick={() => setF((p) => ({ ...p, source: s }))}>
            {s === "all" ? "All creators" : s === "official" ? "SkillList Studio" : "Community workshop"}
          </Check>
        ))}
      </FilterGroup>
      <ToolsFilter tools={tools} selected={f.tools} onToggle={(t) => toggle("tools", t)} />
    </div>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block" aria-label="Filters">
        <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pb-10 pr-2 no-scrollbar">{sidebar}</div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-16 z-20 -mx-1 mb-6 bg-bg/80 px-1 py-3 backdrop-blur-xl">
          <div className="flex gap-2">
            <label className="relative flex-1">
              <span className="sr-only">Search skills</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                value={f.q}
                onChange={(e) => setF((p) => ({ ...p, q: e.target.value, sort: e.target.value && p.sort === "relevance" ? "relevance" : p.sort }))}
                placeholder="Search by task, tool or outcome — e.g. “blender product render”"
                className="h-12 w-full rounded-full border border-border-strong bg-bg-elev pl-11 pr-10 text-[15px] outline-none transition focus:border-accent-1 focus:ring-4 focus:ring-accent-1/15"
                data-testid="marketplace-search"
                type="search"
              />
              {f.q && (
                <button onClick={() => setF((p) => ({ ...p, q: "" }))} className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-fg/5" aria-label="Clear search">
                  <X className="size-4" />
                </button>
              )}
            </label>
            <Button variant="secondary" className="h-12 lg:hidden" onClick={() => setPanel(true)} aria-label="Open filters">
              <SlidersHorizontal /> <span className="hidden sm:inline">Filters</span>
              {activeChips.length > 0 && <span className="rounded-full bg-fg px-1.5 text-[10px] text-bg">{activeChips.length}</span>}
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <p className="mr-auto text-sm text-muted" aria-live="polite" data-testid="result-count">
              {pluralize(results.length, "skill")}
              {f.q && (
                <>
                  {" "}
                  for “<span className="text-fg">{f.q}</span>”
                </>
              )}
            </p>
            {activeChips.map((c) => (
              <button key={c.label} onClick={c.clear} className="flex items-center gap-1 rounded-full border border-border-strong px-2.5 py-1 text-xs text-fg-soft hover:bg-fg/5">
                {c.label} <X className="size-3" />
              </button>
            ))}
            {activeChips.length > 0 && (
              <button onClick={() => setF((p) => ({ ...p, categories: [], tools: [], levels: [], source: "all" }))} className="text-xs text-muted underline-offset-4 hover:text-fg hover:underline">
                Clear all
              </button>
            )}
            <div className="relative">
              <select
                value={f.sort}
                onChange={(e) => setF((p) => ({ ...p, sort: e.target.value as SortKey }))}
                className="h-8 appearance-none rounded-full border border-border-strong bg-bg-elev pl-3 pr-8 text-xs outline-none"
                aria-label="Sort by"
                data-testid="sort"
              >
                {sorts.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
            </div>
            <div className="hidden rounded-full border border-border-strong p-0.5 sm:flex">
              {(["grid", "list"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLayout(l)}
                  className={cn("grid size-7 place-items-center rounded-full transition", layout === l ? "bg-fg text-bg" : "text-muted hover:text-fg")}
                  aria-label={`${l} view`}
                  aria-pressed={layout === l}
                >
                  {l === "grid" ? <LayoutGrid className="size-3.5" /> : <List className="size-3.5" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="surface grid place-items-center px-6 py-20 text-center">
            <Search className="size-8 text-muted" />
            <h2 className="mt-4 text-lg font-semibold">No skill found</h2>
            <p className="mt-2 max-w-sm text-sm text-muted">Try fewer filters or another wording. Can’t find it? Build it yourself in the Workshop and sell it to others.</p>
            <div className="mt-6 flex gap-2">
              <Button variant="secondary" onClick={() => setF({ ...paramsToFilters(new URLSearchParams()) })}>
                Reset filters
              </Button>
              <a href={`/workshop/new${f.q ? `?title=${encodeURIComponent(f.q)}` : ""}`} className="inline-flex h-10 items-center rounded-full bg-fg px-4 text-sm font-medium text-bg">
                Create this skill
              </a>
            </div>
          </div>
        ) : (
          <div className={cn(layout === "grid" ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3" : "grid gap-3")}>
            {results.slice(0, limit).map((s, i) => (
              <SkillCard key={s.slug} skill={s} stats={stats[s.slug]} owned={owned.has(s.slug)} layout={layout} priority={i < 6} />
            ))}
          </div>
        )}
        {limit < results.length && (
          <div ref={sentinel} className="mt-10 flex justify-center">
            <Button variant="secondary" onClick={() => setLimit((l) => l + PAGE)}>
              Load more ({results.length - limit} left)
            </Button>
          </div>
        )}
      </div>

      {panel && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setPanel(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[min(360px,90vw)] animate-fade-up flex-col bg-bg-elev shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-4">
              <span className="font-semibold">Filters</span>
              <button onClick={() => setPanel(false)} className="grid size-8 place-items-center rounded-full hover:bg-fg/5" aria-label="Close filters">
                <X className="size-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{sidebar}</div>
            <div className="border-t border-border p-4">
              <Button className="w-full" onClick={() => setPanel(false)}>
                Show {pluralize(results.length, "skill")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">{title}</legend>
      <div className="space-y-0.5">{children}</div>
    </fieldset>
  );
}

function Check({ on, onClick, children, count, radio }: { on: boolean; onClick: () => void; children: React.ReactNode; count?: number; radio?: boolean }) {
  return (
    <button
      type="button"
      role={radio ? "radio" : "checkbox"}
      aria-checked={on}
      onClick={onClick}
      className={cn("flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition", on ? "bg-fg/[0.06] text-fg" : "text-fg-soft hover:bg-fg/[0.03] hover:text-fg")}
    >
      <span className={cn("grid size-4 shrink-0 place-items-center border transition", radio ? "rounded-full" : "rounded-[5px]", on ? "border-fg bg-fg" : "border-border-strong")}>
        {on && <span className={cn("bg-bg", radio ? "size-1.5 rounded-full" : "size-2 rounded-[2px]")} />}
      </span>
      <span className="flex min-w-0 flex-1 items-center gap-1.5 truncate">{children}</span>
      {count !== undefined && <span className="text-xs tabular-nums text-muted">{count}</span>}
    </button>
  );
}

function ToolsFilter({ tools, selected, onToggle }: { tools: { name: string; count: number }[]; selected: string[]; onToggle: (t: string) => void }) {
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);
  const list = tools.filter((t) => t.name.toLowerCase().includes(q.toLowerCase()));
  const shown = all || q ? list : list.slice(0, 12);
  return (
    <FilterGroup title="Tools">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter tools…" className="mb-2 h-8 w-full rounded-lg border border-border bg-bg-elev px-2.5 text-xs outline-none focus:border-accent-1" aria-label="Filter tools" />
      {shown.map((t) => (
        <Check key={t.name} on={selected.includes(t.name)} onClick={() => onToggle(t.name)} count={t.count}>
          {t.name}
        </Check>
      ))}
      {!q && list.length > 12 && (
        <button onClick={() => setAll((a) => !a)} className="mt-1 px-2 text-xs text-accent-1 hover:underline">
          {all ? "Show less" : `Show all ${list.length}`}
        </button>
      )}
    </FilterGroup>
  );
}
