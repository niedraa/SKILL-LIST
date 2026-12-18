"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useCart } from "@/lib/local-store";
import { loadIndex } from "@/components/layout/command-palette";
import { useOwned } from "@/lib/client-data";
import { startCheckout } from "@/app/actions/checkout";
import type { SkillSummary } from "@/lib/skill-types";
import { SkillArt } from "@/components/skill-art";
import { Button, ButtonLink } from "@/components/ui/button";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
import { TrustList } from "@/components/skills/trust-list";
import { useLocale } from "@/i18n/locale";

export function CartView() {
  const cart = useCart();
  const owned = useOwned();
  const { t, price, currency } = useLocale();
  const [index, setIndex] = useState<SkillSummary[] | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    loadIndex().then(setIndex);
  }, []);
  useEffect(() => {
    if (params.get("canceled")) toast(t("cart.canceled"));
  }, [params, t]);

  const bySlug = useMemo(() => new Map((index ?? []).map((s) => [s.slug, s])), [index]);
  const items = cart.items.map((s) => bySlug.get(s)).filter((s): s is SkillSummary => !!s);
  const payable = items.filter((s) => !owned.has(s.slug));
  const total = price("skill", payable.length);

  const cats = new Set(items.map((i) => i.category));
  const suggestions = index && items.length ? index.filter((s) => cats.has(s.category) && !cart.items.includes(s.slug) && !owned.has(s.slug)).slice(0, 3) : [];

  function checkout() {
    start(async () => {
      const res = await startCheckout(
        payable.map((s) => s.slug),
        currency,
      );
      if (res.needsAuth) {
        toast(t("cart.needsAccount"));
        router.push("/sign-in?next=/cart");
        return;
      }
      if (res.error) {
        toast.error(res.error);
        return;
      }
      if (res.url) window.location.assign(res.url);
    });
  }

  if (index === null) return <div className="skeleton h-64 w-full rounded-3xl" />;

  if (!items.length)
    return (
      <div className="card-soft flex flex-col items-center px-6 py-24 text-center" data-testid="empty-cart">
        <h2 className="text-[22px] font-semibold tracking-[-0.03em]">{t("cart.emptyTitle")}</h2>
        <p className="mt-2 max-w-sm text-[14.5px] text-muted" suppressHydrationWarning>
          {t("cart.emptyBody", { price: price("skill") })}
        </p>
        <ButtonLink href="/" className="mt-7">
          {t("cart.browse")}
        </ButtonLink>
      </div>
    );

  const steps = [
    [t("cart.step1"), t("cart.step1d")],
    [t("cart.step2"), t("cart.step2d")],
    [t("cart.step3"), t("cart.step3d")],
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <ul className="card-soft divide-y divide-border overflow-hidden" data-testid="cart-items">
          {items.map((s) => (
            <li key={s.slug} className="flex items-center gap-4 px-4 py-4 md:px-5">
              <span className="w-16 shrink-0 overflow-hidden rounded-xl border border-border">
                <SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} size="thumb" />
              </span>
              <div className="min-w-0 flex-1">
                <Link href={`/skills/${s.slug}`} className="text-[15px] font-medium tracking-[-0.01em] hover:underline hover:underline-offset-4">
                  {s.title}
                </Link>
                <div className="text-[12.5px] text-muted">{t(`cat.${s.category}`)}</div>
                {s.proof && (
                  <div className="mt-1 line-clamp-1 text-[12px] text-emerald-700">
                    <span aria-hidden>✓ </span>
                    {s.proof.headline}
                  </div>
                )}
              </div>
              {owned.has(s.slug) ? (
                <span className="rounded-full bg-bg-sunken px-2.5 py-1 text-[12px] font-medium text-fg-soft">{t("cart.owned")}</span>
              ) : (
                <span className="text-[15px] font-medium tabular-nums" suppressHydrationWarning>
                  {price("skill")}
                </span>
              )}
              <button
                onClick={() => cart.remove(s.slug)}
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-bg-sunken hover:text-fg"
                aria-label={t("cart.removeAria", { title: s.title })}
              >
                <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                  <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
        <button onClick={cart.clear} className="mt-3 px-1 text-[13px] text-muted transition-colors hover:text-fg">
          {t("cart.clear")}
        </button>
        {suggestions.length > 0 && (
          <div className="mt-16">
            <span className="eyebrow">{t("cart.suggestEyebrow")}</span>
            <h2 className="mt-2 text-[22px] font-semibold tracking-[-0.03em]">{t("cart.suggestTitle")}</h2>
            <SkillGrid className="mt-6 lg:grid-cols-3 2xl:grid-cols-3">
              {suggestions.map((s) => (
                <SkillCard key={s.slug} skill={s} />
              ))}
            </SkillGrid>
          </div>
        )}
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card-soft p-6">
          <h2 className="text-[17px] font-semibold tracking-[-0.02em]">{t("cart.summary")}</h2>
          <dl className="mt-5 space-y-3 text-[14px]">
            <div className="flex justify-between text-fg-soft">
              <dt suppressHydrationWarning>{t("cart.line", { n: payable.length, price: price("skill") })}</dt>
              <dd className="tabular-nums" suppressHydrationWarning>
                {total}
              </dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>{t("cart.vat")}</dt>
              <dd>{t("cart.included")}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-border pt-4">
              <dt className="text-[15px] font-medium">{t("cart.total")}</dt>
              <dd className="text-[22px] font-semibold tracking-[-0.03em] tabular-nums" data-testid="cart-total" suppressHydrationWarning>
                {total}
              </dd>
            </div>
          </dl>
          <Button size="lg" className="mt-6 w-full justify-between" onClick={checkout} loading={pending} disabled={!payable.length} data-testid="checkout">
            <span>{t("cart.checkout")}</span>
            <span className="tabular-nums" suppressHydrationWarning>
              {total}
            </span>
          </Button>
          <TrustList compact className="mt-6 border-t border-border pt-5 text-muted sm:grid-cols-2" />
        </div>
        <ol className="mt-6 space-y-3 px-1 text-[13px]">
          {steps.map(([title, d], i) => (
            <li key={i} className="flex gap-3">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-bg-sunken text-[11px] font-medium text-muted">{i + 1}</span>
              <span>
                <span className="font-medium">{title}</span> <span className="text-muted">— {d}</span>
              </span>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
