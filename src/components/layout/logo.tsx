import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/config";

/** The mark: a Y-shaped skill tree; the green node is a tested skill. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-[26px]", className)} aria-hidden>
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path d="M9.5 9 L16 17 L22.5 9 M16 17 V24" stroke="var(--bg-elev, #fff)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="22.5" cy="9" r="2.6" fill="#34d399" />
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
