import Link from "next/link";

/** Thin ink strip above the header: the store's core promise, linking to how runs are verified. */
export function AnnounceBar() {
  return (
    <div className="bg-fg text-bg">
      <div className="container-page flex h-8 items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.1em]">
        <span className="hidden sm:inline">Every skill shows a verified run before you buy</span>
        <span className="sm:hidden">Verified run on every skill</span>
        <span className="opacity-40">/</span>
        <span className="hidden md:inline">14-day refund · instant download</span>
        <Link href="/docs#verification" className="underline decoration-bg/40 underline-offset-4 hover:decoration-bg">
          How we test →
        </Link>
      </div>
    </div>
  );
}
