import { cn } from "@/lib/utils";

const ITEMS = [
  ["Instant download", "Zip lands in your library the second you pay"],
  ["14-day refund", "Doesn’t work as described? Money back"],
  ["Secure checkout", "Payments handled by Stripe"],
  ["Lifetime updates", "Every future version included"],
] as const;

/** Risk-reversal list shown under every buy button. */
export function TrustList({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <ul className={cn("grid gap-x-4 gap-y-2 text-[12px] sm:grid-cols-2", className)} data-testid="trust-list">
      {ITEMS.map(([t, d]) => (
        <li key={t} className="flex gap-2">
          <svg viewBox="0 0 12 12" className="mt-[3px] size-3 shrink-0" aria-hidden>
            <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span>
            <span className="font-medium">{t}</span>
            {!compact && <span className="block text-muted">{d}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}
