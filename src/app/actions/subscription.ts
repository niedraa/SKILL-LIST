"use server";

import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { billingPortalUrl, cancelDemoSubscription, getSubscription, startSubscription, SubscriptionError } from "@/lib/subscriptions";

export async function subscribe(plan: string, currency?: string): Promise<{ url?: string; error?: string; needsAuth?: boolean }> {
  const parsed = z.enum(["monthly", "yearly"]).safeParse(plan);
  if (!parsed.success) return { error: "Unknown plan." };
  const user = await getCurrentUser();
  if (!user) return { needsAuth: true };
  try {
    return { url: (await startSubscription(user, parsed.data, typeof currency === "string" ? currency.slice(0, 3) : undefined)).url };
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
