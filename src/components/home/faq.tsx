export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="divide-y divide-border border-y border-fg">
      {items.map((it, i) => (
        <details key={it.q} className="faq-item group py-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_auto] items-baseline text-[15px] tracking-tight transition-[padding] duration-200 hover:pl-1">
            <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            {it.q}
            <span className="inline-block font-mono text-muted transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="mt-2 max-w-2xl pl-12 text-[13.5px] leading-relaxed text-muted">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
