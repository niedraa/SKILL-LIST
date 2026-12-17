"use client";

import { Children, useId, useRef, useState } from "react";

type Tab = { id: string; letter: string; role: string; title: string; kind: string };

/** Exhibit switcher: all panels are server-rendered (crawlable); this only toggles which one shows. */
export function ExhibitTabs({ tabs, initial = 0, children }: { tabs: Tab[]; initial?: number; children: React.ReactNode }) {
  const [active, setActive] = useState(initial);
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
        <div role="tablist" aria-label="Exhibits" className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
          {tabs.map((t, i) => {
            const on = i === active;
            return (
              <button
                key={t.id}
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
                className={`group relative flex min-w-[10.5rem] shrink-0 flex-col items-start gap-1 border-r border-border px-4 py-3 text-left transition-colors ${on ? "bg-fg text-bg" : "hover:bg-bg-sunken"}`}
                data-testid="exhibit-tab"
              >
                <span className={`font-mono text-[10px] uppercase tracking-[0.1em] ${on ? "text-bg/70" : "text-muted"}`}>
                  {t.letter} · {t.role} · {t.kind}
                </span>
                <span className="line-clamp-1 text-[13px] font-medium tracking-tight">{t.title}</span>
                {!on && <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-fg transition-transform duration-300 group-hover:scale-x-100" />}
              </button>
            );
          })}
        </div>
        <div className="hidden shrink-0 items-center gap-1 border-l border-border px-3 sm:flex">
          <span className="mr-2 font-mono text-[11px] tabular-nums text-muted">
            {tabs[active]?.letter} / {tabs.length}
          </span>
          <button type="button" onClick={() => go(active - 1)} className="grid size-8 place-items-center border border-border hover:border-fg" aria-label="Previous exhibit">
            ←
          </button>
          <button type="button" onClick={() => go(active + 1)} className="grid size-8 place-items-center border border-border hover:border-fg" aria-label="Next exhibit">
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
