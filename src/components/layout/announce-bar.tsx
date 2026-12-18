import Link from "next/link";

/** Thin ink strip above the header: the store's core promise, linking to how runs are verified. */
export function AnnounceBar() {
  return (
    <div className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-orange-500 text-white">
      <div className="container-page flex h-9 items-center justify-center gap-3 overflow-hidden whitespace-nowrap text-[12.5px] font-medium">
        <span className="hidden sm:inline">Every skill is tested on a real task before you buy</span>
        <span className="sm:hidden">Every skill tested before you buy</span>
        <span className="opacity-40">/</span>
        <span className="hidden md:inline">14-day refund · instant download</span>
        <Link href="/docs#verification" className="underline decoration-white/50 underline-offset-4 hover:decoration-white">
          How we test →
        </Link>
      </div>
    </div>
  );
}
