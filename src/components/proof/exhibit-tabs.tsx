"use client";

import { Children, useId, useRef, useState } from "react";
import { useLocale } from "@/i18n/locale";

/** `role` and `kind` are i18n keys (`proof.role.*`, `proof.kind.*`) or, for files, a plain filename. */
type Tab = { id: string; letter: string; role: string; title: string; kind: string };

/** Exhibit switcher: all panels are server-rendered (crawlable); this only toggles which one shows. */
export function ExhibitTabs({ tabs, initial = 0, children }: { tabs: Tab[]; initial?: number; children: React.ReactNode }) {
  const [active, setActive] = useState(initial);
  const { t } = useLocale();
  const label = (s: string) => (s.startsWith("proof.") ? t(s) : s);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = Children.toArray(children);
  const go = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  return (
    <div>
      <div className="flex items-stretch border-b border-border">
        <div role="tablist" aria-label={t("proof.exhibits")} className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
          {tabs.map((tab, i) => {
            const on = i === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={`${uid}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${uid}-panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") go(i + 1);
                  if (e.key === "ArrowLeft") go(i - 1);
                }}
                className={`group relative flex min-w-[10.5rem] shrink-0 flex-col items-start gap-1 px-5 py-3.5 text-left transition-colors ${on ? "bg-bg-sunken/70" : "hover:bg-bg-sunken/50"}`}
                data-testid="exhibit-tab"
              >
                <span className="text-[11.5px] font-medium text-muted">
                  {tab.letter} · {label(tab.role)} · {label(tab.kind)}
                </span>
                <span className={`line-clamp-1 text-[13px] font-medium tracking-tight ${on ? "text-fg" : "text-fg-soft"}`}>{tab.title}</span>
                <span className={`absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-fg transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"}`} />
              </button>
            );
          })}
        </div>
        <div className="hidden shrink-0 items-center gap-1.5 px-4 sm:flex">
          <span className="mr-1.5 text-[11.5px] tabular-nums text-muted">
            {tabs[active]?.letter} / {tabs.length}
          </span>
          <button type="button" onClick={() => go(active - 1)} className="grid size-8 place-items-center rounded-full border border-border bg-bg-elev shadow-sm transition-colors hover:border-fg/30" aria-label={t("proof.prev")}>
            ←
          </button>
          <button type="button" onClick={() => go(active + 1)} className="grid size-8 place-items-center rounded-full border border-border bg-bg-elev shadow-sm transition-colors hover:border-fg/30" aria-label={t("proof.next")}>
            →
          </button>
        </div>
      </div>
      {panels.map((p, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${uid}-panel-${i}`}
          aria-labelledby={`${uid}-tab-${i}`}
          hidden={i !== active}
          className="exhibit-panel p-4 md:p-6"
          data-testid="exhibit-panel"
        >
          {p}
        </div>
      ))}
    </div>
  );
}
