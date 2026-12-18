"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/locale";
import { cn } from "@/lib/utils";
import { SubscribeButton } from "./subscribe-button";

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={cn("mt-[3px] size-3.5 shrink-0", className)} aria-hidden>
      <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Features({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className={cn("mt-7 space-y-3 border-t pt-7 text-[14px] leading-snug", dark ? "border-white/15 text-white/85" : "border-border text-fg-soft")}>
      {items.map((f) => (
        <li key={f} className="flex gap-2.5">
          <Check className={dark ? "text-white" : "text-emerald-600"} />
          {f}
        </li>
      ))}
    </ul>
  );
}

/** The three plans, priced in the visitor's currency. */
export function PricingPlans({ count }: { count: number }) {
  const { t, price, money, amount, saving } = useLocale();
  const all = [
    t("pricing.all.skills", { count }),
    t("pricing.all.updates"),
    t("pricing.all.exports"),
    t("pricing.all.mcp"),
    t("pricing.all.proof"),
    t("pricing.all.cancel"),
  ];
  const single = [t("pricing.single.f1"), t("pricing.single.f2"), t("pricing.single.f3"), t("pricing.single.f4")];
  const perMonthYearly = money(Math.round(amount("yearly") / 12));

  return (
    <div className="mx-auto grid max-w-5xl items-stretch gap-5 md:grid-cols-3" data-testid="pricing-plans">
      {/* Single skill */}
      <div className="card-soft flex flex-col p-7 md:mt-6">
        <div className="text-[15px] font-semibold tracking-[-0.01em]">{t("pricing.single.name")}</div>
        <p className="mt-1 text-[13.5px] text-muted">{t("pricing.single.desc")}</p>
        <div className="mt-6 flex items-baseline gap-1.5">
          <span className="text-[2.6rem] font-semibold leading-none tracking-[-0.045em]" data-testid="plan-price-skill" suppressHydrationWarning>
            {price("skill")}
          </span>
          <span className="text-[14px] text-muted">{t("pricing.single.once")}</span>
        </div>
        <Features items={single} />
        <div className="mt-auto pt-8">
          <Link
            href="/"
            className="flex h-12 items-center justify-center rounded-full border border-border bg-bg-elev text-[15px] font-medium shadow-sm transition-colors hover:border-fg/30"
          >
            {t("pricing.single.cta")}
          </Link>
        </div>
      </div>

      {/* Monthly — recommended */}
      <div className="relative flex flex-col rounded-3xl bg-fg p-7 text-white shadow-[0_30px_60px_-30px_rgba(15,15,20,0.55)]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold tracking-[-0.01em]">{t("pricing.monthly.name")}</span>
          <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-[12px] font-medium text-white">{t("pricing.popular")}</span>
        </div>
        <p className="mt-1 text-[13.5px] text-white/60">{t("pricing.monthly.desc")}</p>
        <div className="mt-6 flex items-baseline gap-1.5">
          <span className="text-[2.6rem] font-semibold leading-none tracking-[-0.045em]" data-testid="plan-price-monthly" suppressHydrationWarning>
            {price("monthly")}
          </span>
          <span className="text-[14px] text-white/60">{t("common.perMonth")}</span>
        </div>
        <Features items={all} dark />
        <div className="mt-auto pt-8">
          <SubscribeButton plan="monthly" inverse>
            <span suppressHydrationWarning>{t("pricing.monthly.cta", { price: price("monthly") })}</span>
          </SubscribeButton>
        </div>
      </div>

      {/* Yearly */}
      <div className="card-soft flex flex-col p-7 md:mt-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[15px] font-semibold tracking-[-0.01em]">{t("pricing.yearly.name")}</span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[12px] font-medium text-emerald-700" data-testid="plan-saving" suppressHydrationWarning>
            {t("pricing.save", { n: saving })}
          </span>
        </div>
        <p className="mt-1 text-[13.5px] text-muted" suppressHydrationWarning>
          {t("pricing.yearly.desc", { price: perMonthYearly })}
        </p>
        <div className="mt-6 flex items-baseline gap-1.5">
          <span className="text-[2.6rem] font-semibold leading-none tracking-[-0.045em]" data-testid="plan-price-yearly" suppressHydrationWarning>
            {price("yearly")}
          </span>
          <span className="text-[14px] text-muted">{t("common.perYear")}</span>
        </div>
        <Features items={all} />
        <div className="mt-auto pt-8">
          <SubscribeButton plan="yearly" variant="secondary">
            <span suppressHydrationWarning>{t("pricing.yearly.cta", { price: price("yearly") })}</span>
          </SubscribeButton>
        </div>
      </div>
    </div>
  );
}
