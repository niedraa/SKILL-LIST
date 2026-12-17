"use client";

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
        <span className="meta">{count} skills</span>
        {count > 5 && (
          <label className="relative w-64">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter your library" className="h-9 w-full border-b border-border bg-transparent text-sm outline-none focus:border-fg" />
          </label>
        )}
      </div>
      {children}
    </div>
  );
}
