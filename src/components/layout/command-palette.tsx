"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { categories } from "@/content/categories";
import { categoryBySlug } from "@/content/categories";
import { scoreSkill } from "@/lib/search";
import type { SkillSummary } from "@/lib/skill-types";

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useCommandPalette = () => useContext(Ctx);

let indexPromise: Promise<SkillSummary[]> | null = null;
export function loadIndex() {
  indexPromise ??= fetch("/api/skills")
    .then((r) => r.json())
    .then((d: { skills: SkillSummary[] }) => d.skills)
    .catch(() => {
      indexPromise = null;
      return [];
    });
  return indexPromise;
}

export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [skills, setSkills] = useState<SkillSummary[]>([]);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target?.closest("input, textarea, [contenteditable=true]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Warm the search index when the browser is idle so the first ⌘K is instant.
  useEffect(() => {
    const t = window.setTimeout(() => void loadIndex(), 2500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (open) loadIndex().then(setSkills);
  }, [open]);

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const results = useMemo(() => {
    if (!q.trim()) return skills.filter((s) => s.featured).slice(0, 8);
    return skills
      .map((s) => ({ s, score: scoreSkill(s, q) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((x) => x.s);
  }, [q, skills]);

  const ctx = useMemo(() => ({ open: () => setOpen(true) }), []);

  // Highlight the best match whenever the result list changes (e.g. when the index finishes
  // loading after the user has typed), so Enter opens the top skill, not "see all results".
  const listKey = `${q}|${results.map((r) => r.slug).join(",")}`;
  const [picked, setPicked] = useState<{ key: string; value: string }>({ key: "", value: "" });
  const firstValue = results[0] ? `skill-${results[0].slug}` : q.trim() ? "search-all" : "";
  const selected = picked.key === listKey ? picked.value : firstValue;

  return (
    <Ctx.Provider value={ctx}>
      {children}
      <Command.Dialog
        value={selected}
        onValueChange={(v) => setPicked({ key: listKey, value: v })}
        open={open}
        onOpenChange={(o) => {
          setOpen(o);
          if (!o) setQ("");
        }}
        shouldFilter={false}
        label="Search skills"
        overlayClassName="fixed inset-0 z-[90] bg-bg/80"
        contentClassName="fixed left-1/2 top-[12vh] z-[100] w-[min(680px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden border border-fg bg-bg animate-fade-up"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Command.Input
            value={q}
            onValueChange={setQ}
            placeholder="Search 180+ skills, tools, categories…"
            className="h-14 flex-1 bg-transparent text-lg tracking-tight outline-none placeholder:text-muted"
          />
          <span className="kbd">ESC</span>
        </div>
        <Command.List className="max-h-[60vh] overflow-y-auto p-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.08em] [&_[cmdk-group-heading]]:text-muted">
          <Command.Empty className="px-4 py-10 text-center text-sm text-muted">
            No skill matches “{q}”.{" "}
            <button className="text-fg underline underline-offset-4" onClick={() => go(`/workshop/new?title=${encodeURIComponent(q)}`)}>
              Build it in the Workshop →
            </button>
          </Command.Empty>
          {results.length > 0 && (
            <Command.Group heading={q ? "Skills" : "Featured skills"}>
              {results.map((s) => (
                <Item key={s.slug} value={`skill-${s.slug}`} onSelect={() => go(`/skills/${s.slug}`)}>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{s.title}</div>
                    <div className="truncate text-xs text-muted">{s.tagline}</div>
                  </div>
                  <span className="meta shrink-0">{categoryBySlug[s.category].name}</span>
                </Item>
              ))}
            </Command.Group>
          )}
          {q.trim() && (
            <Command.Group heading="Search">
              <Item value="search-all" onSelect={() => go(`/?q=${encodeURIComponent(q)}`)}>
                See all results for “{q}” →
              </Item>
            </Command.Group>
          )}
          {!q && (
            <>
              <Command.Group heading="Categories">
                {categories.map((c) => (
                  <Item key={c.slug} value={`cat-${c.slug}`} onSelect={() => go(`/categories/${c.slug}`)}>
                    {c.name}
                    <span className="ml-auto text-xs text-muted">{c.short}</span>
                  </Item>
                ))}
              </Command.Group>
              <Command.Group heading="Go to">
                {[
                  { href: "/", label: "Catalog" },
                  { href: "/workshop", label: "Workshop — build & sell a skill" },
                  { href: "/library", label: "Library" },
                  { href: "/wishlist", label: "Wishlist" },
                  { href: "/cart", label: "Cart" },
                  { href: "/docs", label: "How to install skills" },
                ].map((l) => (
                  <Item key={l.href} value={`nav-${l.href}`} onSelect={() => go(l.href)}>
                    {l.label}
                  </Item>
                ))}
              </Command.Group>
            </>
          )}
        </Command.List>
      </Command.Dialog>
    </Ctx.Provider>
  );
}

function Item({ children, value, onSelect }: { children: React.ReactNode; value: string; onSelect: () => void }) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 px-3 py-2.5 text-sm text-fg-soft data-[selected=true]:bg-fg data-[selected=true]:text-bg [&_.meta]:data-[selected=true]:text-bg/60 [&_.text-muted]:data-[selected=true]:text-bg/60"
    >
      {children}
    </Command.Item>
  );
}
