"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { categories } from "@/content/categories";
import { SkillCard, SkillGrid } from "./skill-card";
import { filterSkills, filtersToParams, paramsToFilters, type Filters, type SortKey } from "@/lib/search";
import type { CategorySlug, SkillLevel, SkillSummary } from "@/lib/skill-types";
import { useOwned, useStats } from "@/lib/client-data";
import { cn, levelLabel } from "@/lib/utils";

const PAGE = 24;
const sorts: { key: SortKey; label: string }[] = [
  { key: "relevance", label: "Recommended" },
  { key: "popular", label: "Best selling" },
  { key: "rating", label: "Top rated" },
  { key: "newest", label: "Newest" },
  { key: "az", label: "A–Z" },
];

export function Marketplace({ skills, tools, lockedCategory }: { skills: SkillSummary[]; tools: { name: string; count: number }[]; lockedCategory?: string }) {
  const params = useSearchParams();
  const [f, setF] = useState<Filters>(() => paramsToFilters(params));
  const [limit, setLimit] = useState(PAGE);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const stats = useStats();
  const owned = useOwned();
  const q = useDeferredValue(f.q);
  const sentinel = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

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
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setLimit((l) => l + PAGE), { rootMargin: "800px" });
    io.observe(el);
    return () => io.disconnect();
  }, [results.length]);

  const activeCat = f.categories[0] ?? null;
  const setCat = (c: CategorySlug | null) => setF((p) => ({ ...p, categories: c ? [c] : [] }));
  const filtered = f.levels.length > 0 || f.tools.length > 0 || f.source !== "all";

  return (
    <div>
      {/* Search */}
      <label className="relative block border-b border-fg">
        <span className="sr-only">Search skills</span>
        <input
          ref={searchRef}
          value={f.q}
          onChange={(e) => setF((p) => ({ ...p, q: e.target.value }))}
          placeholder="Search by task, tool or outcome"
          className="h-14 w-full bg-transparent pr-20 text-xl tracking-[-0.03em] outline-none placeholder:text-muted md:h-16 md:text-3xl"
          data-testid="marketplace-search"
          type="search"
          autoComplete="off"
        />
        {f.q && (
          <button onClick={() => setF((p) => ({ ...p, q: "" }))} className="meta absolute right-0 top-1/2 -translate-y-1/2 hover:text-fg" aria-label="Clear search">
            Clear
          </button>
        )}
      </label>

      {/* Category tabs */}
      {!lockedCategory && (
        <div className="no-scrollbar -mx-5 mt-5 flex gap-x-5 overflow-x-auto px-5 text-[13px] md:mx-0 md:flex-wrap md:gap-y-2 md:px-0" role="group" aria-label="Category">
          <Tab on={!activeCat} onClick={() => setCat(null)} count={counts.total}>
            All
          </Tab>
          {categories.map((c) => (
            <Tab key={c.slug} on={activeCat === c.slug} onClick={() => setCat(activeCat === c.slug ? null : c.slug)} count={counts.by.get(c.slug) ?? 0}>
              {c.name}
            </Tab>
          ))}
        </div>
      )}

      {/* Filter line */}
      <div className="no-scrollbar sticky top-14 z-20 -mx-5 mt-5 flex items-center gap-x-6 overflow-x-auto whitespace-nowrap border-y border-border bg-bg px-5 py-3 text-[13px] md:mx-0 md:flex-wrap md:gap-y-2 md:overflow-visible md:px-0">
        <span className="shrink-0 font-medium tabular-nums" aria-live="polite" data-testid="result-count">
          {results.length} {results.length === 1 ? "skill" : "skills"}
          {f.q && <span className="font-normal text-muted"> for “{f.q}”</span>}
        </span>
        <Select label="Level" value={f.levels[0] ?? ""} onChange={(v) => setF((p) => ({ ...p, levels: v ? [v as SkillLevel] : [] }))} options={[["", "Any"], ...(["beginner", "intermediate", "advanced"] as const).map((l) => [l, levelLabel[l]] as [string, string])]} />
        <Select
          label="Tool"
          value={f.tools[0] ?? ""}
          onChange={(v) => setF((p) => ({ ...p, tools: v ? [v] : [] }))}
          options={[["", "Any"], ...tools.slice(0, 120).map((t) => [t.name, `${t.name} (${t.count})`] as [string, string])]}
        />
        <Select label="By" value={f.source} onChange={(v) => setF((p) => ({ ...p, source: v as Filters["source"] }))} options={[["all", "Everyone"], ["official", "SkillList"], ["community", "Community"]]} />
        {filtered && (
          <button onClick={() => setF((p) => ({ ...p, levels: [], tools: [], source: "all" }))} className="text-muted underline underline-offset-4 hover:text-fg">
            Reset
          </button>
        )}
        <div className="flex shrink-0 items-center gap-6 md:ml-auto">
          <Select label="Sort" value={f.sort} onChange={(v) => setF((p) => ({ ...p, sort: v as SortKey }))} options={sorts.map((s) => [s.key, s.label])} testId="sort" />
          <div className="hidden gap-3 sm:flex">
            {(["grid", "list"] as const).map((l) => (
              <button key={l} onClick={() => setLayout(l)} aria-pressed={layout === l} className={cn("capitalize", layout === l ? "text-fg underline underline-offset-4" : "text-muted hover:text-fg")}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6">
        {results.length === 0 ? (
          <div className="border border-border px-6 py-24 text-center">
            <p className="text-3xl tracking-[-0.03em]">Nothing yet for “{f.q || "these filters"}”.</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">Try fewer filters or other words — or write this skill yourself in the Workshop and sell it.</p>
            <div className="mt-8 flex justify-center gap-6 text-sm">
              <button onClick={() => setF(paramsToFilters(new URLSearchParams()))} className="underline underline-offset-4">
                Reset filters
              </button>
              <a href={`/workshop/new${f.q ? `?title=${encodeURIComponent(f.q)}` : ""}`} className="underline underline-offset-4">
                Create this skill
              </a>
            </div>
          </div>
        ) : layout === "grid" ? (
          <SkillGrid>
            {results.slice(0, limit).map((s, i) => (
              <SkillCard key={s.slug} skill={s} stats={stats[s.slug]} owned={owned.has(s.slug)} priority={i < 6} />
            ))}
          </SkillGrid>
        ) : (
          <div className="grid gap-px border border-border bg-border">
            {results.slice(0, limit).map((s) => (
              <SkillCard key={s.slug} skill={s} stats={stats[s.slug]} owned={owned.has(s.slug)} layout="list" />
            ))}
          </div>
        )}
        {limit < results.length && (
          <div ref={sentinel} className="mt-10 text-center">
            <button onClick={() => setLimit((l) => l + PAGE)} className="text-sm underline underline-offset-4">
              Load more — {results.length - limit} left
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Tab({ on, onClick, count, children }: { on: boolean; onClick: () => void; count: number; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cn("shrink-0 whitespace-nowrap py-1 transition-colors", on ? "text-fg underline decoration-1 underline-offset-[6px]" : "text-muted hover:text-fg")}>
      {children}
      <sup className="ml-0.5 font-mono text-[9px]">{count}</sup>
    </button>
  );
}

function Select({ label, value, onChange, options, testId }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][]; testId?: string }) {
  return (
    <label className="flex shrink-0 items-center gap-1.5 text-muted">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)} className="max-w-48 cursor-pointer appearance-none bg-transparent [field-sizing:content] text-fg underline decoration-border underline-offset-4 outline-none hover:decoration-fg" data-testid={testId}>
        {options.map(([v, l]) => (
          <option key={v} value={v} className="bg-bg text-fg">
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
