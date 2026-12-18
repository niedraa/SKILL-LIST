import type { Metadata } from "next";
import { T } from "@/i18n/locale";
import { WishlistView } from "./wishlist-view";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <div className="container-page pb-20">
      <header className="pb-8 pt-12 md:pt-16">
        <span className="eyebrow">
          <T k="wishlist.eyebrow" />
        </span>
        <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          <T k="wishlist.title" />
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
          <T k="wishlist.lead" />
        </p>
      </header>
      <WishlistView />
    </div>
  );
}
