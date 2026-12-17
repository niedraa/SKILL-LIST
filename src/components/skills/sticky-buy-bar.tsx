"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useOwned } from "@/lib/client-data";
import { useCart } from "@/lib/local-store";
import { openCartDrawer } from "@/components/layout/cart-drawer";
import { PRICE_LABEL } from "@/lib/config";

/** Slides up once the main buy box scrolls out of view, so the purchase is always one tap away. */
export function StickyBuyBar({ slug, title, claim, targetId = "buy-box" }: { slug: string; title: string; claim?: string; targetId?: string }) {
  const [show, setShow] = useState(false);
  const owned = useOwned();
  const cart = useCart();
  const router = useRouter();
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
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border lg:hidden bg-bg/95 backdrop-blur-md transition-transform duration-300 ease-out ${show ? "translate-y-0" : "translate-y-full"}`}
      aria-hidden={!show}
      inert={!show}
      data-testid="sticky-buy"
    >
      <div className="container-page flex items-center gap-4 py-3">
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-medium tracking-tight">{title}</div>
          {claim && <div className="hidden truncate font-mono text-[10.5px] text-muted sm:block">✓ {claim}</div>}
        </div>
        <span className="font-display hidden text-lg sm:block">{PRICE_LABEL}</span>
        <button
          type="button"
          onClick={() => {
            if (!inCart) {
              cart.add(slug);
              openCartDrawer();
            } else openCartDrawer();
          }}
          className="hidden h-10 border border-fg px-4 text-sm transition-colors hover:bg-bg-sunken md:block"
        >
          {inCart ? "In cart ✓" : "Add to cart"}
        </button>
        <button
          type="button"
          onClick={() => {
            cart.add(slug);
            router.push("/cart");
          }}
          className="group flex h-10 items-center gap-3 bg-fg px-5 text-sm text-bg transition-opacity hover:opacity-90"
        >
          Buy now <span className="font-mono sm:hidden">{PRICE_LABEL}</span>
          <span className="arrow hidden sm:inline">→</span>
        </button>
      </div>
    </div>
  );
}
