"use client";

import { Check, Heart, Plus, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCart, useWishlist } from "@/lib/local-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PRICE_LABEL } from "@/lib/config";

export function AddToCartIcon({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const cart = useCart();
  const router = useRouter();
  const inCart = cart.has(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        cart.toggle(slug);
        if (!inCart) toast.success("Added to cart", { description: title, action: { label: "View cart", onClick: () => router.push("/cart") } });
      }}
      aria-pressed={inCart}
      aria-label={inCart ? `Remove ${title} from cart` : `Add ${title} to cart`}
      className={cn(
        "relative z-10 grid size-9 place-items-center rounded-full border transition-all",
        inCart ? "border-transparent bg-fg text-bg" : "border-border-strong bg-bg-elev text-fg hover:scale-105 hover:border-fg/40",
        className,
      )}
    >
      {inCart ? <Check className="size-4" /> : <Plus className="size-4" />}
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
        "relative z-10 inline-flex items-center justify-center gap-2 rounded-full transition",
        withLabel ? "h-12 border border-border-strong px-5 text-sm font-medium hover:bg-fg/5" : "size-9 text-muted hover:text-accent-3",
        on && "text-accent-3",
        className,
      )}
    >
      <Heart className={cn("size-4", on && "fill-current")} />
      {withLabel && (on ? "Saved" : "Save")}
    </button>
  );
}

export function BuyBox({ slug, title }: { slug: string; title: string }) {
  const cart = useCart();
  const router = useRouter();
  const inCart = cart.has(slug);
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="lg"
        variant="gradient"
        className="flex-1"
        onClick={() => {
          cart.add(slug);
          router.push("/cart");
        }}
        data-testid="buy-now"
      >
        <ShoppingBag /> Buy now · {PRICE_LABEL}
      </Button>
      <Button
        size="lg"
        variant="secondary"
        onClick={() => {
          cart.toggle(slug);
          toast.success(inCart ? "Removed from cart" : "Added to cart", { description: title });
        }}
        aria-pressed={inCart}
        data-testid="add-to-cart"
      >
        {inCart ? <Check /> : <Plus />} {inCart ? "In cart" : "Add to cart"}
      </Button>
      <WishlistButton slug={slug} withLabel />
    </div>
  );
}
