"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { categories } from "@/content/categories";
import { useLocale } from "@/i18n/locale";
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
  const { t } = useLocale();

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
        label={t("palette.label")}
        overlayClassName="fixed inset-0 z-[90] bg-black/20 backdrop-blur-sm"
        contentClassName="fixed left-1/2 top-[12vh] z-[100] w-[min(680px,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-3xl border border-border bg-bg-elev shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)] animate-fade-up"
      >
        <div className="flex items-center gap-3 border-b border-border px-5">
          <svg viewBox="0 0 20 20" className="size-4 shrink-0 text-muted" aria-hidden>
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
            <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <Command.Input
            value={q}
            onValueChange={setQ}
            placeholder={t("palette.placeholder")}
            className="h-14 flex-1 bg-transparent text-[17px] tracking-tight outline-none placeholder:text-muted"
          />
          <span className="kbd">esc</span>
        </div>
        <Command.List className="max-h-[60vh] overflow-y-auto p-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.12em] [&_[cmdk-group-heading]]:text-muted">
          <Command.Empty className="px-4 py-10 text-center text-sm text-muted">
            {t("palette.empty", { q })}{" "}
            <button className="font-medium text-fg underline underline-offset-4" onClick={() => go(`/workshop/new?title=${encodeURIComponent(q)}`)}>
              {t("palette.build")}
            </button>
          </Command.Empty>
          {results.length > 0 && (
            <Command.Group heading={q ? t("palette.skills") : t("palette.featured")}>
              {results.map((s) => (
                <Item key={s.slug} value={`skill-${s.slug}`} onSelect={() => go(`/skills/${s.slug}`)}>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{s.title}</div>
                    <div className="truncate text-xs text-muted">{s.tagline}</div>
                  </div>
                  <span className="meta shrink-0">{t(`cat.${s.category}`)}</span>
                </Item>
              ))}
            </Command.Group>
          )}
          {q.trim() && (
            <Command.Group heading={t("palette.search")}>
              <Item value="search-all" onSelect={() => go(`/?q=${encodeURIComponent(q)}`)}>
                {t("palette.seeAll", { q })}
              </Item>
            </Command.Group>
          )}
          {!q && (
            <>
              <Command.Group heading={t("palette.categories")}>
                {categories.map((c) => (
                  <Item key={c.slug} value={`cat-${c.slug}`} onSelect={() => go(`/categories/${c.slug}`)}>
                    {t(`cat.${c.slug}`)}
                    <span className="ml-auto text-xs text-muted">{t(`cat.${c.slug}_short`)}</span>
                  </Item>
                ))}
              </Command.Group>
              <Command.Group heading={t("palette.goTo")}>
                {[
                  { href: "/", label: t("palette.catalog") },
                  { href: "/workshop", label: t("palette.workshop") },
                  { href: "/library", label: t("palette.library") },
                  { href: "/wishlist", label: t("palette.wishlist") },
                  { href: "/?cart=1", label: t("palette.cart") },
                  { href: "/docs", label: t("palette.docs") },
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
      className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-fg-soft data-[selected=true]:bg-bg-sunken data-[selected=true]:text-fg"
    >
      {children}
    </Command.Item>
  );
}
