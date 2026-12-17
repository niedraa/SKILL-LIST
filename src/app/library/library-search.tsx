"use client";

import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Filters the server-rendered library rows in place (no refetch). */
export function LibrarySearch({ children, count }: { children: React.ReactNode; count: number }) {
  const [q, setQ] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.querySelectorAll<HTMLElement>(".library-row").forEach((el) => {
      el.hidden = !!q && !el.dataset.title?.includes(q.toLowerCase());
    });
  }, [q]);
  return (
    <div ref={ref}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="text-sm text-muted">{count} skills</span>
        {count > 5 && (
          <label className="relative w-64">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter your library…" className="h-9 w-full rounded-full border border-border-strong bg-bg-elev pl-9 pr-3 text-sm outline-none focus:border-accent-1" />
          </label>
        )}
      </div>
      {children}
    </div>
  );
}
