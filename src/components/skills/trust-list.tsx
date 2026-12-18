import { cn } from "@/lib/utils";
import { T } from "@/i18n/locale";

const ITEMS = ["download", "refund", "secure", "updates"] as const;

/** Risk-reversal list shown under every buy button. */
export function TrustList({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <ul className={cn("grid gap-x-4 gap-y-2 text-[12.5px] sm:grid-cols-2", className)} data-testid="trust-list">
      {ITEMS.map((k) => (
        <li key={k} className="flex gap-2">
          <svg viewBox="0 0 12 12" className="mt-[3px] size-3 shrink-0 text-emerald-600" aria-hidden>
            <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span>
            <span className="font-medium text-fg-soft">
              <T k={`skill.trust.${k}`} />
            </span>
            {!compact && (
              <span className="block text-muted">
                <T k={`skill.trust.${k}D`} />
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
