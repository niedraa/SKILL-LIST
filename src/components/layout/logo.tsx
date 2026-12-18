import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/config";

/** The mark: an index card holding a list — three rules of decreasing length. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-[22px]", className)} aria-hidden>
      <rect width="20" height="20" rx="5.5" fill="currentColor" />
      <rect x="5" y="5.6" width="10" height="1.9" rx="0.95" fill="var(--bg-elev, #fff)" />
      <rect x="5" y="9.05" width="7" height="1.9" rx="0.95" fill="var(--bg-elev, #fff)" />
      <rect x="5" y="12.5" width="4" height="1.9" rx="0.95" fill="var(--bg-elev, #fff)" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("text-[15px] font-semibold leading-none tracking-[-0.02em]", className)}>
      Yoda Skills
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
