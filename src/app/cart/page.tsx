import type { Metadata } from "next";
import { Suspense } from "react";
import { T } from "@/i18n/locale";
import { CartView } from "./cart-view";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="container-page max-w-6xl">
      <header className="pb-8 pt-12 md:pt-16">
        <span className="eyebrow">
          <T k="cart.eyebrow" />
        </span>
        <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          <T k="cart.title" />
        </h1>
      </header>
      <Suspense fallback={<div className="skeleton h-64 w-full rounded-3xl" />}>
        <CartView />
      </Suspense>
    </div>
  );
}
