"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCart, useWishlist } from "@/lib/local-store";
import { openCartDrawer } from "@/components/layout/cart-drawer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/locale";

export function AddToCartIcon({ slug, title, className }: { slug: string; title: string; className?: string }) {
  const cart = useCart();
  const { t } = useLocale();
  const inCart = cart.has(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        cart.toggle(slug);
        if (!inCart) openCartDrawer();
        else toast(t("card.removedToast", { title }));
      }}
      aria-pressed={inCart}
      aria-label={inCart ? t("card.removeAria", { title }) : t("card.addAria", { title })}
      className={cn("relative z-10 text-[12px] font-medium underline-offset-4 hover:underline", className)}
    >
      {inCart ? `${t("card.inCart")} ✓` : `+ ${t("card.addToCart")}`}
    </button>
  );
}

export function WishlistButton({ slug, className, withLabel = false }: { slug: string; className?: string; withLabel?: boolean }) {
  const w = useWishlist();
  const { t } = useLocale();
  const on = w.has(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        w.toggle(slug);
        toast(on ? t("card.wishRemoved") : t("card.wishSaved"));
      }}
      aria-pressed={on}
      aria-label={on ? t("card.wishRemoveAria") : t("card.wishSaveAria")}
      className={cn(
        "relative z-10",
        withLabel ? "h-11 rounded-full border border-border bg-bg-elev px-5 text-sm hover:border-fg/30" : "text-[12px] font-medium hover:underline hover:underline-offset-4",
        className,
      )}
    >
      {on ? t("card.saved") : t("card.save")}
    </button>
  );
}

export function BuyBox({ slug, title }: { slug: string; title: string }) {
  const cart = useCart();
  const router = useRouter();
  const { t, price } = useLocale();
  const inCart = cart.has(slug);
  return (
    <div className="grid gap-2">
      <Button
        className="h-12 w-full justify-between rounded-full px-6 text-[15px]"
        onClick={() => {
          cart.add(slug);
          router.push("/cart");
        }}
        data-testid="buy-now"
      >
        <span>{t("card.buyNow")}</span>
        <span className="tabular-nums" suppressHydrationWarning>{price("skill")}</span>
      </Button>
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <Button
          variant="secondary"
          className="h-11 rounded-full"
          onClick={() => {
            cart.toggle(slug);
            if (inCart) toast(t("card.removedToast", { title }));
            else openCartDrawer();
          }}
          aria-pressed={inCart}
          data-testid="add-to-cart"
        >
          {inCart ? `${t("card.inCart")} ✓` : t("card.addToCart")}
        </Button>
        <WishlistButton slug={slug} withLabel />
      </div>
    </div>
  );
}
