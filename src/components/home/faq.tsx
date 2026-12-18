export function Faq({ items }: { items: { q: React.ReactNode; a: React.ReactNode; id?: string }[] }) {
  return (
    <div className="card-soft divide-y divide-border px-6 md:px-8">
      {items.map((it, i) => (
        <details key={it.id ?? (typeof it.q === "string" ? it.q : i)} className="faq-item group py-5 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium tracking-[-0.01em]">
            {it.q}
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg-sunken text-muted transition-transform duration-300 group-open:rotate-45" aria-hidden>
              +
            </span>
          </summary>
          <div className="mt-2.5 max-w-2xl pr-10 text-[14px] leading-relaxed text-muted">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
