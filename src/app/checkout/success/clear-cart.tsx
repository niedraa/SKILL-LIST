"use client";
import { useEffect } from "react";
import { cartStore } from "@/lib/local-store";
import { invalidateOwned } from "@/lib/client-data";

export function ClearCart({ slugs, all }: { slugs: string[]; all?: boolean }) {
  useEffect(() => {
    cartStore.set((p) => (all ? [] : p.filter((s) => !slugs.includes(s))));
    invalidateOwned();
  }, [slugs, all]);
  return null;
}
