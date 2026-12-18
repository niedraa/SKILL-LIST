"use client";

import { useLocale } from "@/i18n/locale";
import type { PriceKind } from "@/lib/pricing";

/**
 * Translated sentence with a localized price (`{price}`) and, optionally, a translated category name (`{cat}`) in it.
 * Usable from server components.
 */
export function TPrice({ k, vars, kind = "skill", qty, cat, className }: { k: string; vars?: Record<string, string | number>; kind?: PriceKind; qty?: number; cat?: string; className?: string }) {
  const { t, price } = useLocale();
  return (
    <span className={className} suppressHydrationWarning>
      {t(k, { ...vars, price: price(kind, qty), ...(cat ? { cat: t(`cat.${cat}`) } : {}) })}
    </span>
  );
}
