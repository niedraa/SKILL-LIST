import { ChevronDown } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="divide-y divide-border rounded-3xl border border-border bg-card">
      {items.map((it) => (
        <details key={it.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium">
            {it.q}
            <ChevronDown className="size-4 shrink-0 text-muted transition group-open:rotate-180" />
          </summary>
          <div className="mt-3 text-sm leading-relaxed text-muted">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
