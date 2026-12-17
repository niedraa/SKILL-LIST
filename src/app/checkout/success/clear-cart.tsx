"use client";
import { useEffect } from "react";
import { cartStore } from "@/lib/local-store";
import { invalidateOwned } from "@/lib/client-data";

export function ClearCart({ slugs }: { slugs: string[] }) {
  useEffect(() => {
    cartStore.set((p) => p.filter((s) => !slugs.includes(s)));
    invalidateOwned();
  }, [slugs]);
  return null;
}
