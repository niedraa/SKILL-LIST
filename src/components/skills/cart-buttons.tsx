"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCart, useWishlist } from "@/lib/local-store";
import { openCartDrawer } from "@/components/layout/cart-drawer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PRICE_LABEL } from "@/lib/config";

export function AddToCartIcon({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const cart = useCart();
  const inCart = cart.has(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        cart.toggle(slug);
        if (!inCart) openCartDrawer();
        else toast(`${title} — removed from cart`);
      }}
      aria-pressed={inCart}
      aria-label={inCart ? `Remove ${title} from cart` : `Add ${title} to cart`}
      className={cn("relative z-10 font-mono text-[10px] uppercase tracking-[0.08em] underline-offset-4 hover:underline", className)}
    >
      {inCart ? "In cart ✓" : "+ Add to cart"}
    </button>
  );
}

export function WishlistButton({ slug, className, withLabel = false }: { slug: string; className?: string; withLabel?: boolean }) {
  const w = useWishlist();
  const on = w.has(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        w.toggle(slug);
        toast(on ? "Removed from wishlist" : "Saved to wishlist");
      }}
      aria-pressed={on}
      aria-label={on ? "Remove from wishlist" : "Save to wishlist"}
      className={cn(
        "relative z-10",
        withLabel ? "h-10 rounded-xl border border-border px-4 text-sm hover:border-fg" : "font-mono text-[11px] uppercase tracking-[0.06em] hover:underline hover:underline-offset-4",
        className,
      )}
    >
      {on ? "Saved" : "Save"}
    </button>
  );
}

export function BuyBox({ slug, title }: { slug: string; title: string }) {
  const cart = useCart();
  const router = useRouter();
  const inCart = cart.has(slug);
  return (
    <div className="grid gap-2">
      <Button
        className="h-12 w-full justify-between rounded-xl text-[15px]"
        onClick={() => {
          cart.add(slug);
          router.push("/cart");
        }}
        data-testid="buy-now"
      >
        <span>Buy now</span>
        <span className="font-mono">{PRICE_LABEL}</span>
      </Button>
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <Button
          variant="secondary"
          className="rounded-xl"
          onClick={() => {
            cart.toggle(slug);
            if (inCart) toast(`${title} — removed from cart`);
            else openCartDrawer();
          }}
          aria-pressed={inCart}
          data-testid="add-to-cart"
        >
          {inCart ? "In cart ✓" : "Add to cart"}
        </Button>
        <WishlistButton slug={slug} withLabel />
      </div>
    </div>
  );
}
