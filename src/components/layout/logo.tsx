import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/config";

/** The mark: an index card holding a list — three rules of decreasing length. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-[18px]", className)} aria-hidden>
      <rect x="0.75" y="0.75" width="18.5" height="18.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <rect x="4" y="5" width="12" height="2.2" fill="currentColor" />
      <rect x="4" y="9" width="8.5" height="2.2" fill="currentColor" />
      <rect x="4" y="13" width="5" height="2.2" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-[13px] uppercase leading-none tracking-[0.02em]", className)}>
      Skill<span className="text-muted">/</span>List
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
      <LogoMark />
      <Wordmark />
    </Link>
  );
}
