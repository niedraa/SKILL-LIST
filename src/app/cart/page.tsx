import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { CartView } from "./cart-view";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="container-page">
      <PageHeader title="Your cart" />
      <Suspense fallback={<div className="skeleton h-64 w-full" />}>
        <CartView />
      </Suspense>
    </div>
  );
}
