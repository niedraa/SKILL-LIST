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
import { startCheckout } from "@/app/actions/checkout";
import { useLocale } from "@/i18n/locale";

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
  const { t, price, currency } = useLocale();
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
  const total = price("skill", cart.items.length);
  const cats = new Set(items.map((i) => i.category));
  const suggest = index.filter((x) => cats.has(x.category) && !cart.items.includes(x.slug) && x.proof).slice(0, 2);

  return (
    <div className="fixed inset-0 z-[95]" role="dialog" aria-modal="true" aria-label={t("cart.drawerAria")} data-testid="cart-drawer">
      <button className="absolute inset-0 animate-[fade-in_0.2s_ease-out] bg-fg/20 backdrop-blur-[2px]" onClick={close} aria-label={t("cart.closeAria")} />
      <aside className="absolute inset-y-2 right-2 flex w-[min(420px,calc(100vw-1rem))] animate-[slide-in-right_0.35s_cubic-bezier(0.22,1,0.36,1)] flex-col overflow-hidden rounded-3xl border border-border bg-bg-elev shadow-[0_30px_80px_-30px_rgba(15,15,20,0.35)]">
        <header className="flex items-center justify-between px-6 pb-4 pt-5">
          <div>
            <div className="eyebrow">{t("cart.title")}</div>
            <div className="mt-1 text-[18px] font-semibold tracking-[-0.02em]" suppressHydrationWarning>
              {t("cart.count", { n: cart.items.length })} · <span className="tabular-nums">{total}</span>
            </div>
          </div>
          <button
            onClick={close}
            className="grid size-9 place-items-center rounded-full bg-bg-sunken text-muted transition-colors hover:text-fg"
            aria-label={t("common.close")}
          >
            <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
              <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <ul className="flex-1 divide-y divide-border overflow-y-auto border-t border-border">
          {items.length === 0 && <li className="px-6 py-12 text-center text-[14px] text-muted">{t("cart.emptyTitle")}</li>}
          {items.map((s) => (
            <li key={s.slug} className="flex items-center gap-3 px-6 py-3.5">
              <SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} size="thumb" className="w-14 shrink-0 overflow-hidden rounded-xl border border-border" />
              <div className="min-w-0 flex-1">
                <Link href={`/skills/${s.slug}`} onClick={close} className="line-clamp-1 text-[14px] font-medium hover:underline">
                  {s.title}
                </Link>
                <div className="text-[12.5px] text-muted tabular-nums" suppressHydrationWarning>
                  {price("skill")}
                </div>
              </div>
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
          {suggest.length > 0 && (
            <li className="px-6 py-5" data-testid="drawer-suggest">
              <div className="rounded-2xl bg-bg-sunken p-4">
                <div className="eyebrow mb-2">{t("cart.often")}</div>
                {suggest.map((x) => (
                  <div key={x.slug} className="flex items-center gap-3 py-1.5">
                    <SkillArt slug={x.slug} category={x.category} tools={x.tools} title={x.title} size="thumb" className="w-11 shrink-0 overflow-hidden rounded-lg border border-border" />
                    <div className="min-w-0 flex-1">
                      <Link href={`/skills/${x.slug}`} onClick={close} className="line-clamp-1 text-[13px] font-medium hover:underline">
                        {x.title}
                      </Link>
                      <div className="line-clamp-1 text-[11.5px] text-muted">{x.proof?.headline}</div>
                    </div>
                    <button
                      onClick={() => cart.add(x.slug)}
                      className="shrink-0 rounded-full border border-border bg-bg-elev px-2.5 py-1 text-[12px] font-medium shadow-sm transition-colors hover:border-fg/30"
                      aria-label={t("card.addAria", { title: x.title })}
                      suppressHydrationWarning
                    >
                      + {price("skill")}
                    </button>
                  </div>
                ))}
              </div>
            </li>
          )}
        </ul>
        <footer className="space-y-3 border-t border-border p-6">
          <Button
            className="w-full justify-between"
            size="lg"
            disabled={!items.length}
            loading={pending}
            onClick={() =>
              start(async () => {
                const res = await startCheckout(cartStore.get(), currency);
                if (res.needsAuth) {
                  close();
                  router.push("/sign-in?next=/cart");
                } else if (res.error) toast(res.error);
                else if (res.url) window.location.assign(res.url);
              })
            }
            data-testid="drawer-checkout"
          >
            <span>{t("cart.checkout")}</span>
            <span className="tabular-nums" suppressHydrationWarning>
              {total}
            </span>
          </Button>
          <Link href="/cart" onClick={close} className="block text-center text-[13px] text-fg-soft underline-offset-4 hover:underline">
            {t("cart.viewFull")}
          </Link>
          <p className="text-center text-[11.5px] text-muted">{t("cart.fine")}</p>
        </footer>
      </aside>
    </div>
  );
}
