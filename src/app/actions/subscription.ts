"use server";

import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { Email, findOrCreateGuest, issueClaim } from "@/lib/guest";
import { rateLimit } from "@/lib/rate-limit";
import { billingPortalUrl, cancelDemoSubscription, getSubscription, startSubscription, SubscriptionError } from "@/lib/subscriptions";

export async function subscribe(plan: string, currency?: string, email?: string): Promise<{ url?: string; error?: string; needsEmail?: boolean }> {
  const parsed = z.enum(["monthly", "yearly"]).safeParse(plan);
  if (!parsed.success) return { error: "Unknown plan." };
  const cur = typeof currency === "string" ? currency.slice(0, 3) : undefined;
  const user = await getCurrentUser();
  try {
    if (user) return { url: (await startSubscription(user, parsed.data, cur)).url };
    // No account needed: an email is enough (see lib/guest.ts).
    const mail = Email.safeParse(email ?? "");
    if (!mail.success) return { needsEmail: true, error: "Enter your email to continue." };
    if (process.env.DISABLE_RATE_LIMIT !== "true" && !rateLimit(`guest-sub:${mail.data}`, 10, 10 * 60_000).ok) return { error: "Too many attempts. Please wait a few minutes." };
    const guest = await findOrCreateGuest(mail.data);
    const { url, id } = await startSubscription(guest, parsed.data, cur);
    await issueClaim(guest, "subscription", id);
    return { url: url.startsWith("/") ? "/checkout/success?subscribed=1" : url };
  } catch (e) {
    if (e instanceof SubscriptionError) return { error: e.message };
    console.error("[subscribe]", e);
    return { error: "Could not start the subscription. Please try again." };
  }
}

export async function manageSubscription(): Promise<{ url?: string; error?: string; canceled?: boolean }> {
  const user = await getCurrentUser();
  if (!user) return { error: "Please sign in." };
  const sub = await getSubscription(user.id);
  if (!sub) return { error: "No subscription on this account." };
  try {
    if (sub.provider === "demo") {
      await cancelDemoSubscription(user.id);
      return { canceled: true };
    }
    const url = await billingPortalUrl(user.id);
    return url ? { url } : { error: "Billing portal unavailable right now." };
  } catch (e) {
    console.error("[billing-portal]", e);
    return { error: "Billing portal unavailable right now." };
  }
}
