"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useOwned } from "@/lib/client-data";
import { useCart } from "@/lib/local-store";
import { openCartDrawer } from "@/components/layout/cart-drawer";
import { useLocale } from "@/i18n/locale";

/** Slides up once the main buy box scrolls out of view, so the purchase is always one tap away. */
export function StickyBuyBar({ slug, title, claim, targetId = "buy-box" }: { slug: string; title: string; claim?: string; targetId?: string }) {
  const [show, setShow] = useState(false);
  const owned = useOwned();
  const cart = useCart();
  const router = useRouter();
  const { t, price } = useLocale();
  const inCart = cart.has(slug);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [targetId]);

  if (owned.has(slug)) return null;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg-elev/90 shadow-[0_-8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md transition-transform lg:hidden duration-300 ease-out ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
      inert={!show}
      data-testid="sticky-buy"
    >
      <div className="container-page flex items-center gap-3 py-3">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-medium tracking-tight">{title}</div>
          {claim && <div className="hidden truncate text-[12px] text-emerald-700 sm:block">✓ {claim}</div>}
        </div>
        <span className="hidden text-lg font-semibold tracking-tight sm:block" suppressHydrationWarning>
          {price("skill")}
        </span>
        <button
          type="button"
          onClick={() => {
            if (!inCart) {
              cart.add(slug);
              openCartDrawer();
            } else openCartDrawer();
          }}
          className="hidden h-10 rounded-full border border-border bg-bg-elev px-4 text-sm font-medium shadow-sm transition-colors hover:border-fg/30 md:block"
        >
          {inCart ? `${t("card.inCart")} ✓` : t("card.addToCart")}
        </button>
        <button
          type="button"
          onClick={() => {
            cart.add(slug);
            router.push("/cart");
          }}
          className="group flex h-10 items-center gap-2.5 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          {t("card.buyNow")}{" "}
          <span className="opacity-80 sm:hidden" suppressHydrationWarning>
            {price("skill")}
          </span>
          <span className="arrow hidden sm:inline">→</span>
        </button>
      </div>
    </div>
  );
}
