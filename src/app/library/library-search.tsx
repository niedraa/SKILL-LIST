"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/locale";

/** Filters the server-rendered library rows in place (no refetch). */
export function LibrarySearch({ children, count }: { children: React.ReactNode; count: number }) {
  const [q, setQ] = useState("");
  const { t } = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelectorAll<HTMLElement>(".library-row").forEach((el) => {
      el.hidden = !!q && !el.dataset.title?.includes(q.toLowerCase());
    });
  }, [q]);
  return (
    <div ref={ref}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="text-[13px] text-muted">{t("library.count", { n: count })}</span>
        {count > 5 && (
          <label className="relative w-64">
            <span className="sr-only">{t("library.filter")}</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t("library.filter")}
              className="h-10 w-full rounded-full border border-border bg-bg-elev px-4 text-sm shadow-sm outline-none transition-colors placeholder:text-muted focus:border-fg/40"
            />
          </label>
        )}
      </div>
      {children}
    </div>
  );
}
