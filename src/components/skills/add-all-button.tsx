"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/local-store";

export function AddAllButton({ slugs, label }: { slugs: string[]; label: string }) {
  const cart = useCart();
  const router = useRouter();
  return (
    <Button
      size="lg"
      onClick={() => {
        cart.addMany(slugs);
        toast(`${slugs.length} skills added to cart`);
        router.push("/cart");
      }}
      data-testid="add-all"
    >
      {label}
    </Button>
  );
}
