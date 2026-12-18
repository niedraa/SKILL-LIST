"use client";

import { useEffect, useRef, useState } from "react";
import { LANGUAGES, type Lang } from "@/i18n/languages";
import { useLocale } from "@/i18n/locale";
import { PRICES } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const CURRENCIES = Object.keys(PRICES).sort();

/** Language + currency switcher. Both are detected automatically; this only overrides. */
export function LocalePicker({ className, up }: { className?: string; up?: boolean }) {
  const { lang, currency, setLang, setCurrency, t } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const on = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", on);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", on);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div className={cn("relative", className)} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[12.5px] text-muted transition-colors hover:bg-bg-sunken hover:text-fg"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={t("locale.label")}
        data-testid="locale-picker"
      >
        <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
          <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M1.5 8h13M8 1.5c2 2 2.8 4 2.8 6.5S10 12.5 8 14.5M8 1.5C6 3.5 5.2 5.5 5.2 8S6 12.5 8 14.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="uppercase">{lang}</span>
        <span className="opacity-40">·</span>
        <span>{currency}</span>
      </button>
      {open && (
        <div role="dialog" aria-label={t("locale.label")} className={cn("absolute right-0 z-[60] w-72 animate-fade-up rounded-2xl border border-border bg-bg-elev p-3 shadow-xl", up ? "bottom-10" : "top-10")}>
          <div className="eyebrow px-1 pb-2">{t("locale.language")}</div>
          <div className="grid max-h-64 grid-cols-2 gap-0.5 overflow-y-auto">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code as Lang)}
                className={cn("rounded-lg px-2 py-1.5 text-left text-[13px] transition-colors", l.code === lang ? "bg-fg text-bg" : "hover:bg-bg-sunken")}
                lang={l.code}
                data-testid={`lang-${l.code}`}
              >
                {l.name}
              </button>
            ))}
          </div>
          <label className="eyebrow mt-3 block px-1 pb-1.5" htmlFor="currency-select">
            {t("locale.currency")}
          </label>
          <select
            id="currency-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="h-9 w-full rounded-xl border border-border bg-bg px-2.5 text-[13px]"
            data-testid="currency-select"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
