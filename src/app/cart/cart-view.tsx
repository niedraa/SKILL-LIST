"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Lock, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/local-store";
import { loadIndex } from "@/components/layout/command-palette";
import { useOwned } from "@/lib/client-data";
import { startCheckout } from "@/app/actions/checkout";
import type { SkillSummary } from "@/lib/skill-types";
import { CategoryIcon } from "@/components/category-icon";
import { Button, ButtonLink } from "@/components/ui/button";
import { SkillCard } from "@/components/skills/skill-card";
import { formatPrice, PRICE_CENTS, PRICE_LABEL } from "@/lib/config";
import { categoryBySlug } from "@/content/categories";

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
      <div className="surface grid place-items-center px-6 py-24 text-center" data-testid="empty-cart">
        <ShoppingBag className="size-10 text-muted" />
        <h2 className="mt-5 text-xl font-semibold">Your cart is empty</h2>
        <p className="mt-2 max-w-sm text-sm text-muted">Every skill is {PRICE_LABEL}. Find the specialist you need in the marketplace.</p>
        <ButtonLink href="/skills" className="mt-7">
          Explore skills <ArrowRight />
        </ButtonLink>
      </div>
    );

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div>
        <ul className="divide-y divide-border rounded-3xl border border-border bg-card" data-testid="cart-items">
          {items.map((s) => (
            <li key={s.slug} className="flex items-center gap-4 p-5">
              <CategoryIcon slug={s.category} boxed />
              <div className="min-w-0 flex-1">
                <Link href={`/skills/${s.slug}`} className="font-medium hover:underline">
                  {s.title}
                </Link>
                <div className="text-xs text-muted">{categoryBySlug[s.category].name}</div>
              </div>
              {owned.has(s.slug) ? <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs text-success">Already owned</span> : <span className="font-medium tabular-nums">{PRICE_LABEL}</span>}
              <button onClick={() => cart.remove(s.slug)} className="grid size-9 place-items-center rounded-full text-muted hover:bg-fg/5 hover:text-danger" aria-label={`Remove ${s.title}`}>
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        <button onClick={cart.clear} className="mt-3 text-xs text-muted hover:text-fg">
          Clear cart
        </button>
        {suggestions.length > 0 && (
          <div className="mt-14">
            <h2 className="text-lg font-semibold tracking-tight">Complete your kit</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {suggestions.map((s) => (
                <SkillCard key={s.slug} skill={s} />
              ))}
            </div>
          </div>
        )}
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="surface p-6">
          <h2 className="font-semibold">Order summary</h2>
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
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums" data-testid="cart-total">
                {formatPrice(total)}
              </dd>
            </div>
          </dl>
          <Button size="lg" variant="gradient" className="mt-6 w-full" onClick={checkout} loading={pending} disabled={!payable.length} data-testid="checkout">
            <Lock /> Secure checkout
          </Button>
          <p className="mt-4 text-center text-xs leading-relaxed text-muted">Instant access after payment · 14-day refund guarantee · Payments by Stripe</p>
        </div>
      </aside>
    </div>
  );
}
