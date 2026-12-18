"use server";

import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { CheckoutError, createCheckout } from "@/lib/payments";

const Input = z.array(z.string().regex(/^[a-z0-9-]{1,80}$/)).min(1).max(100);

export async function startCheckout(slugs: string[], currency?: string): Promise<{ url?: string; error?: string; needsAuth?: boolean }> {
  const parsed = Input.safeParse(slugs);
  if (!parsed.success) return { error: "Your cart looks invalid. Please refresh and try again." };
  const user = await getCurrentUser();
  if (!user) return { needsAuth: true };
  try {
    const { url } = await createCheckout(user, parsed.data, typeof currency === "string" ? currency.slice(0, 3) : undefined);
    return { url };
  } catch (e) {
    if (e instanceof CheckoutError) return { error: e.message };
    console.error("[checkout]", e);
    return { error: "Something went wrong while starting checkout. Please try again." };
  }
}
