"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, useTransition } from "react";
import { toast } from "sonner";
import { cartStore, useCart } from "@/lib/local-store";
import { loadIndex } from "./command-palette";
import type { SkillSummary } from "@/lib/skill-types";
import { SkillArt } from "@/components/skill-art";
import { Button } from "@/components/ui/button";
import { formatPrice, PRICE_CENTS, PRICE_LABEL } from "@/lib/config";
import { startCheckout } from "@/app/actions/checkout";

/* Tiny open/close store so any "Add to cart" button can slide the drawer in. */
let open = false;
const listeners = new Set<() => void>();
export function openCartDrawer() {
  open = true;
  listeners.forEach((l) => l());
}
function close() {
  open = false;
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => (listeners.add(l), () => listeners.delete(l));

export function CartDrawer() {
  const isOpen = useSyncExternalStore(subscribe, () => open, () => false);
  const cart = useCart();
  const [index, setIndex] = useState<SkillSummary[]>([]);
  const [pending, start] = useTransition();
  const router = useRouter();

  useEffect(() => {
    if (isOpen) loadIndex().then(setIndex);
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;
  const items = cart.items.map((s) => index.find((x) => x.slug === s)).filter((s): s is SkillSummary => !!s);
  const total = cart.items.length * PRICE_CENTS;
  const cats = new Set(items.map((i) => i.category));
  const suggest = index.filter((x) => cats.has(x.category) && !cart.items.includes(x.slug) && x.proof).slice(0, 2);

  return (
    <div className="fixed inset-0 z-[95]" role="dialog" aria-modal="true" aria-label="Cart" data-testid="cart-drawer">
      <button className="absolute inset-0 animate-[fade-in_0.2s_ease-out] bg-fg/25" onClick={close} aria-label="Close cart" />
      <aside className="absolute inset-y-0 right-0 flex w-[min(420px,100vw)] animate-[slide-in-right_0.35s_cubic-bezier(0.22,1,0.36,1)] flex-col border-l border-fg bg-bg">
        <header className="flex items-center justify-between border-b border-fg px-5 py-4">
          <div>
            <div className="meta">Your cart</div>
            <div className="mt-0.5 text-lg font-medium tracking-tight">
              {cart.items.length} skill{cart.items.length === 1 ? "" : "s"} · <span className="font-mono">{formatPrice(total)}</span>
            </div>
          </div>
          <button onClick={close} className="meta hover:text-fg">
            Close ✕
          </button>
        </header>
        <ul className="flex-1 divide-y divide-border overflow-y-auto">
          {items.length === 0 && <li className="px-5 py-10 text-center text-sm text-muted">Your cart is empty.</li>}
          {items.map((s, i) => (
            <li key={s.slug} className="reveal flex items-center gap-3 px-5 py-3" style={{ ["--i" as string]: i }}>
              <SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} size="thumb" className="w-16 shrink-0 border border-border" />
              <div className="min-w-0 flex-1">
                <Link href={`/skills/${s.slug}`} onClick={close} className="line-clamp-1 text-[14px] font-medium hover:underline">
                  {s.title}
                </Link>
                <div className="font-mono text-[11px] text-muted">{PRICE_LABEL}</div>
              </div>
              <button onClick={() => cart.remove(s.slug)} className="meta hover:text-fg" aria-label={`Remove ${s.title}`}>
                ✕
              </button>
            </li>
          ))}
          {suggest.length > 0 && (
            <li className="bg-bg-sunken px-5 py-4" data-testid="drawer-suggest">
              <div className="meta mb-2">Often added with these</div>
              {suggest.map((x) => (
                <div key={x.slug} className="flex items-center gap-3 py-1.5">
                  <SkillArt slug={x.slug} category={x.category} tools={x.tools} title={x.title} size="thumb" className="w-12 shrink-0 border border-border" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/skills/${x.slug}`} onClick={close} className="line-clamp-1 text-[13px] font-medium hover:underline">
                      {x.title}
                    </Link>
                    <div className="line-clamp-1 text-[11.5px] text-muted">{x.proof?.headline}</div>
                  </div>
                  <button onClick={() => cart.add(x.slug)} className="shrink-0 border border-fg px-2 py-1 font-mono text-[10.5px] hover:bg-fg hover:text-bg" aria-label={`Add ${x.title} to cart`}>
                    + {PRICE_LABEL}
                  </button>
                </div>
              ))}
            </li>
          )}
        </ul>
        <footer className="space-y-2 border-t border-fg p-5">
          <Button
            className="w-full justify-between"
            size="lg"
            disabled={!items.length}
            loading={pending}
            onClick={() =>
              start(async () => {
                const res = await startCheckout(cartStore.get());
                if (res.needsAuth) {
                  close();
                  router.push("/sign-in?next=/cart");
                } else if (res.error) toast(res.error);
                else if (res.url) window.location.assign(res.url);
              })
            }
            data-testid="drawer-checkout"
          >
            <span>Checkout</span>
            <span className="font-mono">{formatPrice(total)}</span>
          </Button>
          <Link href="/cart" onClick={close} className="block text-center text-[13px] underline underline-offset-4">
            View full cart
          </Link>
          <p className="pt-1 text-center font-mono text-[10.5px] text-muted">Instant download · 14-day refund · Stripe</p>
        </footer>
      </aside>
    </div>
  );
}
