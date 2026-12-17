import Link from "next/link";
import { site } from "@/lib/config";

export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent-1)" />
          <stop offset=".55" stopColor="var(--accent-3)" />
          <stop offset="1" stopColor="var(--accent-2)" />
        </linearGradient>
      </defs>
      <path d="M16 2 29 9.5v13L16 30 3 22.5v-13z" fill="url(#lg)" />
      <path d="M16 2v28M3 9.5l26 13M29 9.5 3 22.5" stroke="rgba(255,255,255,.55)" strokeWidth="1" fill="none" />
      <path d="M16 9.5 22 13v6l-6 3.5-6-3.5v-6z" fill="rgba(255,255,255,.92)" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight" aria-label={`${site.name} home`}>
      <LogoMark className="size-7 transition-transform duration-500 group-hover:rotate-[60deg]" />
      <span className="text-[17px]">{site.name}</span>
    </Link>
  );
}
