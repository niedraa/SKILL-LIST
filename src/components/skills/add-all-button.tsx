"use client";

import { ShoppingBag } from "lucide-react";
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
      variant="gradient"
      onClick={() => {
        cart.addMany(slugs);
        toast.success(`${slugs.length} skills added to cart`);
        router.push("/cart");
      }}
      data-testid="add-all"
    >
      <ShoppingBag /> {label}
    </Button>
  );
}
