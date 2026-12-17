import Link from "next/link";
import { site } from "@/lib/config";

/** Typographic wordmark — no symbol. */
export function Logo() {
  return (
    <Link href="/" className="text-[15px] font-semibold tracking-[-0.03em]" aria-label={`${site.name} home`}>
      {site.name}
      <span className="text-muted">.</span>
    </Link>
  );
}
