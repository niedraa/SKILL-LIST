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
import { catNo } from "@/lib/format";
import { SkillArt } from "@/components/skill-art";
import { Button, ButtonLink } from "@/components/ui/button";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
import { formatPrice, PRICE_CENTS, PRICE_LABEL } from "@/lib/config";
import { categoryBySlug } from "@/content/categories";
import { TrustList } from "@/components/skills/trust-list";

export function CartView() {
  const cart = useCart();
  const owned = useOwned();
  const [index, setIndex] = useState<SkillSummary[] | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    loadIndex().then(setIndex);
  }, []);
  useEffect(() => {
    if (params.get("canceled")) toast("Checkout canceled — your cart is saved.");
  }, [params]);

  const bySlug = useMemo(() => new Map((index ?? []).map((s) => [s.slug, s])), [index]);
  const items = cart.items.map((s) => bySlug.get(s)).filter((s): s is SkillSummary => !!s);
  const payable = items.filter((s) => !owned.has(s.slug));
  const total = payable.length * PRICE_CENTS;

  const suggestions = useMemo(() => {
    if (!index || !items.length) return [];
    const cats = new Set(items.map((i) => i.category));
    return index.filter((s) => cats.has(s.category) && !cart.items.includes(s.slug) && !owned.has(s.slug)).slice(0, 3);
  }, [index, items, cart.items, owned]);

  function checkout() {
    start(async () => {
      const res = await startCheckout(payable.map((s) => s.slug));
      if (res.needsAuth) {
        toast("Create a free account to receive your skills");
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

  if (index === null) return <div className="skeleton h-64 w-full" />;

  if (!items.length)
    return (
      <div className="border border-border px-6 py-24 text-center" data-testid="empty-cart">
        <h2 className="text-xl tracking-[-0.025em]">Your cart is empty.</h2>
        <p className="mt-2 max-w-sm text-sm text-muted">Every skill is {PRICE_LABEL}. Find the specialist you need in the marketplace.</p>
        <ButtonLink href="/" className="mt-7">
          Browse the catalog →
        </ButtonLink>
      </div>
    );

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div>
        <ul className="divide-y divide-border border-y border-fg" data-testid="cart-items">
          {items.map((s) => (
            <li key={s.slug} className="flex items-baseline gap-4 py-3">
              <span className="w-16 shrink-0 self-center border border-border"><SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} size="thumb" /></span>
              <span className="w-12 shrink-0 font-mono text-[10.5px] text-muted">{catNo(s.no)}</span>
              <div className="min-w-0 flex-1">
                <Link href={`/skills/${s.slug}`} className="text-[15px] font-medium tracking-tight hover:underline hover:underline-offset-4">
                  {s.title}
                </Link>
                <div className="meta">{categoryBySlug[s.category].name}</div>
                {s.proof && <div className="mt-1 line-clamp-1 text-[12px] text-muted">✓ {s.proof.headline}</div>}
              </div>
              {owned.has(s.slug) ? <span className="meta text-fg">Already owned</span> : <span className="font-mono text-sm">{PRICE_LABEL}</span>}
              <button onClick={() => cart.remove(s.slug)} className="meta hover:text-fg" aria-label={`Remove ${s.title}`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button onClick={cart.clear} className="meta mt-3 hover:text-fg">
          Clear cart
        </button>
        {suggestions.length > 0 && (
          <div className="mt-14">
            <h2 className="border-b border-fg pb-3 text-lg font-medium tracking-[-0.02em]">Complete your kit</h2>
            <SkillGrid className="mt-6 lg:grid-cols-3 2xl:grid-cols-3">
              {suggestions.map((s) => (
                <SkillCard key={s.slug} skill={s} />
              ))}
            </SkillGrid>
          </div>
        )}
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="border border-fg bg-bg-elev p-5 shadow-[6px_6px_0_0_var(--fg)]">
          <h2 className="meta text-fg">Order summary</h2>
          <dl className="mt-5 space-y-2.5 text-sm">
            <div className="flex justify-between text-fg-soft">
              <dt>
                {payable.length} skill{payable.length === 1 ? "" : "s"} × {PRICE_LABEL}
              </dt>
              <dd className="tabular-nums">{formatPrice(total)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>VAT</dt>
              <dd>Included</dd>
            </div>
            <div className="flex justify-between border-t border-fg pt-3 text-lg font-medium">
              <dt>Total</dt>
              <dd className="font-mono" data-testid="cart-total">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>
          <Button size="lg" className="mt-6 w-full justify-between" onClick={checkout} loading={pending} disabled={!payable.length} data-testid="checkout">
            <span>Checkout</span>
            <span className="font-mono">{formatPrice(total)}</span>
          </Button>
          <TrustList compact className="mt-5 border-t border-border pt-4 sm:grid-cols-2" />
        </div>
        <ol className="mt-6 space-y-3 text-[12.5px]">
          {[
            ["Pay securely", "Stripe checkout, about 30 seconds."],
            ["Download", "Your skills appear in your library instantly."],
            ["Drop into Claude", "Unzip into ~/.claude/skills or upload in Claude.ai."],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-3">
              <span className="font-display text-muted">0{i + 1}</span>
              <span>
                <span className="font-medium">{t}</span> <span className="text-muted">— {d}</span>
              </span>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
