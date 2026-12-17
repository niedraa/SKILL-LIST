export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="divide-y divide-border border-y border-fg">
      {items.map((it, i) => (
        <details key={it.q} className="group py-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-baseline text-[15px] tracking-tight">
            <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            {it.q}
            <span className="font-mono text-muted group-open:hidden">+</span>
            <span className="hidden font-mono text-muted group-open:inline">−</span>
          </summary>
          <div className="mt-2 max-w-2xl pl-12 text-[13.5px] leading-relaxed text-muted">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
