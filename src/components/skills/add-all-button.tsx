"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/local-store";
import { useLocale } from "@/i18n/locale";

/**
 * Adds several skills to the cart at once, then opens the cart.
 * Pass `count` to get the localized "Add all N — €x" label, or a ready-made `label`.
 */
export function AddAllButton({ slugs, label, count }: { slugs: string[]; label?: string; count?: number }) {
  const cart = useCart();
  const router = useRouter();
  const { t, price } = useLocale();
  const text = count !== undefined ? t("skill.addAllPrice", { n: count, price: price("skill", count) }) : (label ?? "");
  return (
    <Button
      size="lg"
      onClick={() => {
        cart.addMany(slugs);
        toast(t("skill.addedToast", { n: slugs.length }));
        router.push("/cart");
      }}
      data-testid="add-all"
      suppressHydrationWarning
    >
      {text}
    </Button>
  );
}
