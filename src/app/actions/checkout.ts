"use server";

import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { CheckoutError, createCheckout } from "@/lib/payments";
import { Email, findOrCreateGuest, issueClaim } from "@/lib/guest";
import { rateLimit } from "@/lib/rate-limit";

const Input = z.array(z.string().regex(/^[a-z0-9-]{1,80}$/)).min(1).max(100);

/** Starts checkout for the cart. Signed-in buyers pay as themselves; guests only need an email. */
export async function startCheckout(slugs: string[], currency?: string, email?: string): Promise<{ url?: string; error?: string; needsEmail?: boolean }> {
  const parsed = Input.safeParse(slugs);
  if (!parsed.success) return { error: "Your cart looks invalid. Please refresh and try again." };
  const cur = typeof currency === "string" ? currency.slice(0, 3) : undefined;
  const user = await getCurrentUser();
  try {
    if (user) return { url: (await createCheckout(user, parsed.data, cur)).url };
    const mail = Email.safeParse(email ?? "");
    if (!mail.success) return { needsEmail: true, error: "Enter your email to receive your skills." };
    if (process.env.DISABLE_RATE_LIMIT !== "true" && !rateLimit(`guest-checkout:${mail.data}`, 10, 10 * 60_000).ok) return { error: "Too many attempts. Please wait a few minutes." };
    const guest = await findOrCreateGuest(mail.data);
    const { url, orderId } = await createCheckout(guest, parsed.data, cur);
    await issueClaim(guest, "order", orderId);
    return { url };
  } catch (e) {
    if (e instanceof CheckoutError) return { error: e.message };
    console.error("[checkout]", e);
    return { error: "Something went wrong while starting checkout. Please try again." };
  }
}
