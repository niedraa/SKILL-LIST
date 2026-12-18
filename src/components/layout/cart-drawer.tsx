"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, useTransition } from "react";
import { cartStore, useCart } from "@/lib/local-store";
import { loadIndex } from "./command-palette";
import type { SkillSummary } from "@/lib/skill-types";
import { SkillArt } from "@/components/skill-art";
import { Button } from "@/components/ui/button";
import { startCheckout } from "@/app/actions/checkout";
import { useSession } from "@/lib/auth-client";
import { useOwned } from "@/lib/client-data";
import { useLocale } from "@/i18n/locale";
import { cn } from "@/lib/utils";

/* Tiny open/close store so any "Add to cart" button can pop the widget open. */
let open = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
export function openCartDrawer() {
  open = true;
  emit();
}
function setOpen(v: boolean) {
  open = v;
  emit();
}
const subscribe = (l: () => void) => (listeners.add(l), () => listeners.delete(l));

const EMAIL_KEY = "yodaskills:email";
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/**
 * The cart is a floating widget, not a page: a launcher in the corner and a small panel where the
 * visitor pays directly. No account needed: guests only give an email (see lib/guest.ts).
 */
export function CartDrawer() {
  const isOpen = useSyncExternalStore(subscribe, () => open, () => false);
  const cart = useCart();
  const owned = useOwned();
  const { data: session } = useSession();
  const { t, price, currency } = useLocale();
  const [index, setIndex] = useState<SkillSummary[]>([]);
  const [pending, start] = useTransition();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen || cart.items.length) void loadIndex().then(setIndex);
  }, [isOpen, cart.items.length]);

  // Remember the guest's email between visits; open from ?cart=1 (return from payment, old /cart links).
  useEffect(() => {
    const saved = window.localStorage.getItem(EMAIL_KEY);
    const params = new URLSearchParams(window.location.search);
    const t0 = setTimeout(() => {
      if (saved) setEmail(saved);
      if (params.has("cart")) {
        setOpen(true);
        if (params.get("canceled")) setError(null);
        params.delete("cart");
        params.delete("canceled");
        const qs = params.toString();
        window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}`);
      }
    }, 0);
    return () => clearTimeout(t0);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const outside = (e: PointerEvent) => {
      const el = e.target as Element;
      if (!panelRef.current?.contains(el) && !el.closest?.("[data-cart-launcher]")) setOpen(false);
    };
    window.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", outside);
    };
  }, [isOpen]);

  const bySlug = new Map(index.map((s) => [s.slug, s]));
  const items = cart.items.map((s) => bySlug.get(s)).filter((s): s is SkillSummary => !!s);
  const payable = items.filter((s) => !owned.has(s.slug));
  const total = price("skill", payable.length);
  const cats = new Set(items.map((i) => i.category));
  const suggest = index.filter((x) => cats.has(x.category) && !cart.items.includes(x.slug) && !owned.has(x.slug) && x.proof).slice(0, 2);
  const guest = !session;

  function pay() {
    setError(null);
    if (guest && !isEmail(email)) {
      setError(t("cart.emailInvalid"));
      emailRef.current?.focus();
      return;
    }
    start(async () => {
      if (guest) window.localStorage.setItem(EMAIL_KEY, email.trim());
      const res = await startCheckout(
        payable.map((s) => s.slug),
        currency,
        guest ? email.trim() : undefined,
      );
      if (res.needsEmail) {
        setError(t("cart.emailInvalid"));
        emailRef.current?.focus();
      } else if (res.error) setError(res.error);
      else if (res.url) window.location.assign(res.url);
    });
  }

  if (!cart.items.length && !isOpen) return null;

  return (
    <>
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label={t("cart.drawerAria")}
          data-testid="cart-drawer"
          className="fixed inset-x-2 bottom-2 z-[95] flex max-h-[calc(100dvh-1rem)] animate-fade-up flex-col overflow-hidden rounded-3xl border border-border bg-bg-elev shadow-[0_30px_80px_-24px_rgba(15,15,20,0.4)] sm:inset-x-auto sm:bottom-[5.25rem] sm:right-5 sm:w-[23.5rem] sm:max-h-[min(42rem,calc(100dvh-7rem))]"
        >
          <header className="flex items-center justify-between px-5 pb-3 pt-4">
            <div>
              <div className="text-[16px] font-semibold tracking-[-0.02em]">{t("cart.title")}</div>
              <div className="text-[12.5px] text-muted" suppressHydrationWarning>
                {t("cart.count", { n: cart.items.length })}
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="grid size-8 place-items-center rounded-full bg-bg-sunken text-muted transition-colors hover:text-fg" aria-label={t("common.close")}>
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </header>

          <ul className="min-h-0 flex-1 overflow-y-auto px-3" data-testid="cart-items">
            {!items.length && <li className="px-2 py-10 text-center text-[14px] text-muted">{t("cart.emptyTitle")}</li>}
            {items.map((s) => (
              <li key={s.slug} className="flex items-center gap-3 rounded-2xl px-2 py-2 hover:bg-bg-sunken" data-testid="cart-item">
                <span className="w-14 shrink-0 overflow-hidden rounded-xl border border-border">
                  {s.proof?.card ? (
                    // eslint-disable-next-line @next/next/no-img-element -- small static cover
                    <img src={s.proof.card} alt="" width={800} height={500} className="block aspect-[16/10] w-full object-cover" loading="lazy" />
                  ) : (
                    <SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} size="thumb" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <Link href={`/skills/${s.slug}`} onClick={() => setOpen(false)} className="line-clamp-1 text-[13.5px] font-medium hover:underline">
                    {s.title}
                  </Link>
                  <div className="text-[12.5px] text-muted tabular-nums" suppressHydrationWarning>
                    {owned.has(s.slug) ? t("cart.alreadyOwned") : price("skill")}
                  </div>
                </div>
                <button
                  onClick={() => cart.remove(s.slug)}
                  className="grid size-7 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-bg-elev hover:text-fg"
                  aria-label={t("cart.removeAria", { title: s.title })}
                >
                  <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                    <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            ))}
            {suggest.length > 0 && (
              <li className="px-2 pb-1 pt-3" data-testid="drawer-suggest">
                <div className="eyebrow mb-1.5">{t("cart.often")}</div>
                {suggest.map((x) => (
                  <div key={x.slug} className="flex items-center gap-2 py-1">
                    <Link href={`/skills/${x.slug}`} onClick={() => setOpen(false)} className="line-clamp-1 min-w-0 flex-1 text-[12.5px] text-fg-soft hover:underline">
                      {x.title}
                    </Link>
                    <button
                      onClick={() => cart.add(x.slug)}
                      className="shrink-0 rounded-full border border-border bg-bg-elev px-2.5 py-0.5 text-[12px] font-medium transition-colors hover:border-fg/30"
                      aria-label={t("card.addAria", { title: x.title })}
                      suppressHydrationWarning
                    >
                      + {price("skill")}
                    </button>
                  </div>
                ))}
              </li>
            )}
          </ul>

          <footer className="space-y-2.5 border-t border-border p-4">
            {guest ? (
              <div>
                <label htmlFor="cart-email" className="mb-1.5 block text-[12.5px] font-medium">
                  {t("cart.emailLabel")}
                </label>
                <input
                  ref={emailRef}
                  id="cart-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && pay()}
                  aria-invalid={!!error || undefined}
                  className="h-11 w-full rounded-xl border border-border bg-bg px-3.5 text-[14.5px] outline-none transition-colors focus:border-fg/40"
                  data-testid="cart-email"
                />
              </div>
            ) : (
              <p className="truncate text-[12.5px] text-muted">{t("cart.payingAs", { email: session.user.email })}</p>
            )}
            {error && (
              <p className="rounded-xl bg-bg-sunken px-3 py-2 text-[13px]" role="alert">
                {error}
              </p>
            )}
            <Button className="w-full justify-between" size="lg" disabled={!payable.length} loading={pending} onClick={pay} data-testid="drawer-checkout">
              <span>{t("cart.pay")}</span>
              <span className="tabular-nums" suppressHydrationWarning>
                {total}
              </span>
            </Button>
            <p className="text-center text-[11.5px] leading-snug text-muted">{guest ? t("cart.noAccount") : t("cart.fine")}</p>
          </footer>
        </div>
      )}

      {cart.items.length > 0 && (
        <button
          data-cart-launcher
          onClick={() => setOpen(!open)}
          aria-expanded={isOpen}
          aria-label={t("header.cartAria", { n: cart.items.length })}
          data-testid="cart-button"
          className={cn(
            "fixed bottom-5 right-5 z-[94] h-13 items-center gap-2.5 rounded-full bg-fg pl-4 pr-5 text-bg shadow-[0_18px_40px_-14px_rgba(15,15,20,0.55)] transition-transform hover:scale-[1.03] active:scale-[0.98]",
            isOpen ? "hidden sm:flex" : "flex",
          )}
        >
          <span className="relative">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
              <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
            </svg>
            <span data-testid="cart-count" className="absolute -right-2 -top-2 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-bg px-1 text-[11px] font-semibold text-fg">
              {cart.items.length}
            </span>
          </span>
          <span className="text-[14px] font-medium tabular-nums" suppressHydrationWarning>
            {price("skill", cart.items.length)}
          </span>
        </button>
      )}
    </>
  );
}

/** Kept for callers that clear the cart after paying. */
export function clearCart() {
  cartStore.set([]);
}
