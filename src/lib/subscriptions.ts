import "server-only";
import { and, desc, eq, inArray, or } from "drizzle-orm";
import { revalidateTag } from "next/cache";
import { getDb, schema } from "./db";
import { newId } from "./ids";
import { PLANS, site, type PlanId } from "./config";
import { normCurrency } from "./pricing";
import { paymentsMode } from "./payments-mode";
import { polarFetch } from "./polar";
import { STATS_TAG } from "./stats";

/**
 * All-access subscription (monthly / yearly) sold through Polar.
 * Entitlement = a subscription that is active or trialing and whose paid period has not ended.
 * Polar keeps a subscription "active" with cancel_at_period_end until the period ends, then "canceled".
 */

export type SubscriptionRow = typeof schema.subscription.$inferSelect;

const LIVE = ["active", "trialing"] as const;
const GRACE_MS = 24 * 3600 * 1000; // renewals can land a few hours after period end

export function isEntitled(s: Pick<SubscriptionRow, "status" | "currentPeriodEnd"> | null | undefined, now = Date.now()) {
  if (!s) return false;
  if (!(LIVE as readonly string[]).includes(s.status)) return false;
  return !s.currentPeriodEnd || s.currentPeriodEnd.getTime() + GRACE_MS > now;
}

export async function getSubscription(userId: string): Promise<SubscriptionRow | null> {
  const db = await getDb();
  const rows = await db.select().from(schema.subscription).where(eq(schema.subscription.userId, userId)).orderBy(desc(schema.subscription.updatedAt)).limit(5);
  return rows.find((r) => isEntitled(r)) ?? rows.find((r) => r.status !== "pending") ?? null;
}

export async function hasAllAccess(userId: string): Promise<boolean> {
  return isEntitled(await getSubscription(userId));
}

function productFor(plan: PlanId) {
  return plan === "monthly" ? process.env.POLAR_PRODUCT_MONTHLY : process.env.POLAR_PRODUCT_YEARLY;
}

export function subscriptionsMode(): "polar" | "demo" | "disabled" {
  const pm = paymentsMode();
  if (pm === "polar") return productFor("monthly") && productFor("yearly") ? "polar" : "disabled";
  return pm === "demo" ? "demo" : "disabled";
}

export class SubscriptionError extends Error {}

function addPeriod(plan: PlanId, from = new Date()) {
  const d = new Date(from);
  if (plan === "monthly") d.setMonth(d.getMonth() + 1);
  else d.setFullYear(d.getFullYear() + 1);
  return d;
}

/** Starts a subscription checkout and returns the URL to send the user to. */
export async function startSubscription(user: { id: string; email: string }, plan: PlanId, currency?: string): Promise<{ url: string; id: string }> {
  if (!(plan in PLANS)) throw new SubscriptionError("Unknown plan.");
  const mode = subscriptionsMode();
  if (mode === "disabled") throw new SubscriptionError("Subscriptions are not available yet. Please try again later.");
  if (await hasAllAccess(user.id)) throw new SubscriptionError("You already have All-access.");
  const db = await getDb();

  if (mode === "demo") {
    const id = newId("sub_");
    await db.insert(schema.subscription).values({ id, userId: user.id, provider: "demo", plan, status: "active", currentPeriodEnd: addPeriod(plan) });
    bust();
    return { url: "/account?subscribed=1", id };
  }

  const productId = productFor(plan)!;
  const body = (withEmail: boolean) =>
    JSON.stringify({
      products: [productId],
      currency: normCurrency(currency).toLowerCase(),
      ...(withEmail ? { customer_email: user.email } : {}),
      external_customer_id: user.id,
      metadata: { kind: "subscription", userId: user.id, plan },
      success_url: `${site.url}/checkout/success?subscription_checkout={CHECKOUT_ID}`,
      return_url: `${site.url}/pricing`,
    });
  let checkout: { id: string; url: string };
  try {
    checkout = await polarFetch("/v1/checkouts/", { method: "POST", body: body(true) });
  } catch (e) {
    if (!(e instanceof Error && /customer_email/.test(e.message))) throw e;
    checkout = await polarFetch("/v1/checkouts/", { method: "POST", body: body(false) });
  }
  const id = newId("sub_");
  await db.insert(schema.subscription).values({ id, userId: user.id, provider: "polar", providerCheckoutId: checkout.id, plan, status: "pending" });
  return { url: checkout.url, id };
}

type PolarSubscription = {
  id: string;
  status: string;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  customer_id?: string;
  checkout_id?: string | null;
  product_id?: string;
  metadata?: Record<string, unknown>;
  customer?: { id?: string; external_id?: string | null } | null;
};

function mapStatus(s: string): SubscriptionRow["status"] {
  if (s === "active" || s === "trialing" || s === "past_due") return s;
  if (s === "canceled" || s === "paused" || s === "trial_ended") return "canceled";
  if (s === "unpaid" || s === "incomplete_expired") return "revoked";
  return "pending"; // incomplete
}

function planFromProduct(productId?: string): PlanId | null {
  if (productId && productId === process.env.POLAR_PRODUCT_MONTHLY) return "monthly";
  if (productId && productId === process.env.POLAR_PRODUCT_YEARLY) return "yearly";
  return null;
}

/** Applies a Polar subscription object (from a webhook or an API read) to our table. Idempotent. */
export async function upsertPolarSubscription(sub: PolarSubscription, revoked = false): Promise<SubscriptionRow | null> {
  const db = await getDb();
  const userId = (sub.customer?.external_id ?? (typeof sub.metadata?.userId === "string" ? sub.metadata.userId : null)) as string | null;
  const conds = [eq(schema.subscription.providerSubscriptionId, sub.id)];
  if (sub.checkout_id) conds.push(eq(schema.subscription.providerCheckoutId, sub.checkout_id));
  const [existing] = await db.select().from(schema.subscription).where(or(...conds)).limit(1);
  const patch = {
    providerSubscriptionId: sub.id,
    providerCustomerId: sub.customer_id ?? sub.customer?.id ?? null,
    status: revoked ? ("revoked" as const) : mapStatus(sub.status),
    currentPeriodEnd: sub.current_period_end ? new Date(sub.current_period_end) : null,
    cancelAtPeriodEnd: !!sub.cancel_at_period_end,
    updatedAt: new Date(),
  };
  let row: SubscriptionRow | undefined;
  if (existing) {
    [row] = await db.update(schema.subscription).set(patch).where(eq(schema.subscription.id, existing.id)).returning();
  } else {
    const plan = planFromProduct(sub.product_id) ?? ((sub.metadata?.plan as PlanId) in PLANS ? (sub.metadata!.plan as PlanId) : null);
    if (!userId || !plan) return null; // not a Yoda Skills subscription
    const [u] = await db.select({ id: schema.user.id }).from(schema.user).where(eq(schema.user.id, userId));
    if (!u) return null;
    [row] = await db
      .insert(schema.subscription)
      .values({ id: newId("sub_"), userId, provider: "polar", plan, providerCheckoutId: sub.checkout_id ?? null, ...patch })
      .onConflictDoNothing()
      .returning();
  }
  bust();
  return row ?? null;
}

/** Success-page fallback: reads the checkout and its subscription straight from Polar. */
export async function syncSubscriptionCheckout(checkoutId: string, userId: string): Promise<boolean> {
  if (subscriptionsMode() !== "polar" || !/^[0-9a-f-]{36}$/i.test(checkoutId)) return false;
  const c = await polarFetch<{ status: string; metadata?: Record<string, unknown>; subscription_id?: string | null }>(`/v1/checkouts/${checkoutId}`);
  if (c.metadata?.userId !== userId || c.status !== "succeeded" || !c.subscription_id) return false;
  const sub = await polarFetch<PolarSubscription>(`/v1/subscriptions/${c.subscription_id}`);
  const row = await upsertPolarSubscription({ ...sub, checkout_id: sub.checkout_id ?? checkoutId, metadata: { ...sub.metadata, userId } });
  return isEntitled(row);
}

/** Where a subscriber manages billing: Polar's customer portal (or a local cancel in demo mode). */
export async function billingPortalUrl(userId: string): Promise<string | null> {
  const mode = subscriptionsMode();
  if (mode !== "polar") return null;
  const s = await polarFetch<{ customer_portal_url: string }>("/v1/customer-sessions/", { method: "POST", body: JSON.stringify({ external_customer_id: userId, return_url: `${site.url}/account#subscription` }) });
  return s.customer_portal_url;
}

export async function cancelDemoSubscription(userId: string) {
  const db = await getDb();
  await db
    .update(schema.subscription)
    .set({ status: "canceled", cancelAtPeriodEnd: true, updatedAt: new Date() })
    .where(and(eq(schema.subscription.userId, userId), eq(schema.subscription.provider, "demo"), inArray(schema.subscription.status, ["active", "trialing"])));
  bust();
}

function bust() {
  try {
    revalidateTag(STATS_TAG, { expire: 0 });
  } catch {
    /* outside a request */
  }
}
