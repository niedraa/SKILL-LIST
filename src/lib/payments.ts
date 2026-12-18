import "server-only";
import { revalidateTag } from "next/cache";
import { and, eq, inArray } from "drizzle-orm";
import type Stripe from "stripe";
import { getDb, schema } from "./db";
import { site } from "./config";
import { formatMoney, normCurrency, priceOf } from "./pricing";
import { getAllSkills } from "./catalog";
import { newId } from "./ids";
import { STATS_TAG } from "./stats";
import { escapeHtml, layout, sendEmail } from "./email";
import { createPolarCheckout, getPolarCheckout } from "./polar";
import { paymentsMode } from "./payments-mode";
import { hasAllAccess, upsertPolarSubscription } from "./subscriptions";
import { isOfficialSlug } from "./catalog";

export { paymentsMode, type PaymentsMode } from "./payments-mode";

let stripeClient: Stripe | null = null;
export async function getStripe(): Promise<Stripe> {
  if (stripeClient) return stripeClient;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not configured");
  const { default: StripeCtor } = await import("stripe");
  // Fetch + WebCrypto work everywhere (Node, Vercel, Cloudflare Workers).
  stripeClient = new StripeCtor(key, { appInfo: { name: site.name }, httpClient: StripeCtor.createFetchHttpClient() });
  return stripeClient;
}

export class CheckoutError extends Error {}

export type CheckoutUser = { id: string; email: string; name: string };

/** Creates an order for the given slugs and returns where to send the buyer next. */
export async function createCheckout(user: CheckoutUser, rawSlugs: string[], rawCurrency?: string): Promise<{ url: string; orderId: string }> {
  const currency = normCurrency(rawCurrency);
  const unit = priceOf("skill", currency);
  const mode = paymentsMode();
  if (mode === "disabled") throw new CheckoutError("Payments are not configured yet. Please try again later.");

  const slugs = [...new Set(rawSlugs.map(String))].slice(0, 100);
  if (!slugs.length) throw new CheckoutError("Your cart is empty.");

  const all = await getAllSkills();
  const bySlug = new Map(all.map((s) => [s.slug, s]));
  const valid = slugs.filter((s) => bySlug.has(s));
  if (!valid.length) throw new CheckoutError("These skills are no longer available.");

  const db = await getDb();
  const owned = await db
    .select({ slug: schema.purchase.skillSlug })
    .from(schema.purchase)
    .where(and(eq(schema.purchase.userId, user.id), inArray(schema.purchase.skillSlug, valid)));
  const authored = await db
    .select({ slug: schema.workshopSkill.slug })
    .from(schema.workshopSkill)
    .where(and(eq(schema.workshopSkill.authorId, user.id), inArray(schema.workshopSkill.slug, valid)));
  const ownedSet = new Set([...owned, ...authored].map((o) => o.slug));
  // All-access subscribers already have every official skill.
  if (await hasAllAccess(user.id)) for (const s of valid) if (isOfficialSlug(s)) ownedSet.add(s);
  const items = valid.filter((s) => !ownedSet.has(s));
  if (!items.length) throw new CheckoutError("You already own every skill in your cart.");

  const orderId = newId("ord_");
  await db.insert(schema.order).values({
    id: orderId,
    userId: user.id,
    items,
    totalCents: items.length * unit,
    currency: currency.toLowerCase(),
    provider: mode === "demo" ? "demo" : mode,
  });

  if (mode === "demo") {
    await fulfillOrder(orderId);
    return { url: `/checkout/success?order=${orderId}`, orderId };
  }

  if (mode === "polar") {
    const checkout = await createPolarCheckout({
      amountCents: items.length * unit,
      currency,
      email: user.email,
      userId: user.id,
      orderId,
      skills: items,
      successUrl: `${site.url}/checkout/success?checkout_id={CHECKOUT_ID}`,
      returnUrl: `${site.url}/?cart=1`,
    });
    await db.update(schema.order).set({ providerSessionId: checkout.id }).where(eq(schema.order.id, orderId));
    return { url: checkout.url, orderId };
  }

  const stripe = await getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    client_reference_id: orderId,
    metadata: { orderId, userId: user.id },
    payment_intent_data: { metadata: { orderId, userId: user.id } },
    line_items: items.map((slug) => {
      const s = bySlug.get(slug)!;
      return {
        quantity: 1,
        price_data: {
          currency: currency.toLowerCase(),
          unit_amount: unit,
          product_data: { name: `${s.title} — Claude Skill`, description: s.tagline, metadata: { slug } },
        },
      };
    }),
    automatic_tax: { enabled: process.env.STRIPE_AUTOMATIC_TAX === "true" },
    allow_promotion_codes: process.env.STRIPE_PROMO_CODES === "true",
    success_url: `${site.url}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${site.url}/?cart=1`,
  });
  await db.update(schema.order).set({ providerSessionId: session.id }).where(eq(schema.order.id, orderId));
  if (!session.url) throw new CheckoutError("Could not start checkout.");
  return { url: session.url, orderId };
}

/** Idempotently marks an order paid and grants the purchased skills. */
export async function fulfillOrder(orderId: string): Promise<boolean> {
  const db = await getDb();
  // Atomic claim: only one caller can flip pending/failed → paid (no interactive transaction needed,
  // which keeps this working on HTTP database drivers and edge runtimes).
  const [granted] = await db
    .update(schema.order)
    .set({ status: "paid", paidAt: new Date() })
    .where(and(eq(schema.order.id, orderId), inArray(schema.order.status, ["pending", "failed"])))
    .returning();
  if (granted?.items.length) {
    // Creator earnings are tracked in EUR: non-EUR orders count at the EUR list price.
    const per = granted.currency.toLowerCase() === "eur" ? Math.round(granted.totalCents / Math.max(1, granted.items.length)) : priceOf("skill", "EUR");
    await db
      .insert(schema.purchase)
      .values(granted.items.map((slug) => ({ userId: granted.userId, skillSlug: slug, orderId: granted.id, priceCents: per })))
      .onConflictDoNothing();
  }
  if (!granted) return false;
  try {
    revalidateTag(STATS_TAG, { expire: 0 });
  } catch {
    /* outside a request scope (tests / scripts) */
  }
  void sendReceipt(granted.userId, granted.id, granted.items, formatMoney(granted.totalCents, granted.currency)).catch((e) => console.error("[receipt]", e));
  return true;
}

async function sendReceipt(userId: string, orderId: string, items: string[], total: string) {
  const db = await getDb();
  const [u] = await db.select().from(schema.user).where(eq(schema.user.id, userId));
  if (!u) return;
  const all = await getAllSkills();
  const titles = items.map((s) => all.find((x) => x.slug === s)?.title ?? s);
  // Guests have no password: send them to a one-click email sign-in instead of a login form.
  const [acct] = await db.select({ id: schema.account.id }).from(schema.account).where(eq(schema.account.userId, userId)).limit(1);
  const library = acct ? `${site.url}/library` : `${site.url}/sign-in?next=/library&email=${encodeURIComponent(u.email)}`;
  await sendEmail({
    to: u.email,
    subject: `Your ${site.name} skills are ready (${items.length})`,
    text: `Thanks for your purchase!\n\n${titles.map((t) => `• ${t}`).join("\n")}\n\nTotal: ${total}\nOrder: ${orderId}\nYour library: ${library}${acct ? "" : " (choose “Email me a sign-in link”)"}`,
    html: layout(
      "Your skills are ready ✨",
      `<ul style="color:#b4b4c4;padding-left:18px">${titles.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
       <p style="color:#b4b4c4">Total: <b>${total}</b> · Order ${orderId}</p>
       <a href="${library}" style="display:inline-block;margin-top:8px;background:#fff;color:#0b0b10;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:600">Open my library</a>`,
    ),
  });
}

/** Polar success page fallback: confirms the checkout directly with Polar if the webhook is late. */
export async function syncPolarCheckout(checkoutId: string, userId: string): Promise<string | null> {
  if (paymentsMode() !== "polar" || !/^[0-9a-f-]{36}$/i.test(checkoutId)) return null;
  const c = await getPolarCheckout(checkoutId);
  const orderId = typeof c.metadata?.orderId === "string" ? c.metadata.orderId : null;
  if (!orderId || c.metadata?.userId !== userId) return null;
  if (c.status === "succeeded") await fulfillOrder(orderId);
  return orderId;
}

type PolarEvent = { type: string; data: { id?: string; status?: string; metadata?: Record<string, unknown>; checkout_id?: string | null; refunded_amount?: number; total_amount?: number } };

export async function handlePolarEvent(event: PolarEvent) {
  if (event.type.startsWith("subscription.")) {
    await upsertPolarSubscription(event.data as Parameters<typeof upsertPolarSubscription>[0], event.type === "subscription.revoked");
    return;
  }
  const orderId = typeof event.data?.metadata?.orderId === "string" ? (event.data.metadata.orderId as string) : null;
  if (!orderId) return;
  const db = await getDb();
  switch (event.type) {
    case "order.paid":
      await fulfillOrder(orderId);
      break;
    case "checkout.updated":
      if (event.data.status === "succeeded") await fulfillOrder(orderId);
      if (event.data.status === "failed" || event.data.status === "expired")
        await db.update(schema.order).set({ status: "failed" }).where(and(eq(schema.order.id, orderId), eq(schema.order.status, "pending")));
      break;
    case "order.refunded": {
      // Partial refunds keep access; a full refund revokes the skills of this order.
      const full = (event.data.refunded_amount ?? 0) >= (event.data.total_amount ?? Number.POSITIVE_INFINITY);
      if (full) {
        await db.update(schema.order).set({ status: "refunded" }).where(eq(schema.order.id, orderId));
        await db.delete(schema.purchase).where(eq(schema.purchase.orderId, orderId));
        try {
          revalidateTag(STATS_TAG, { expire: 0 });
        } catch {}
      }
      break;
    }
  }
}

/** Used by the success page in case the webhook hasn't arrived yet. */
export async function syncStripeSession(sessionId: string, userId: string): Promise<string | null> {
  if (paymentsMode() !== "stripe" || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
  const stripe = await getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const orderId = session.metadata?.orderId;
  if (!orderId || session.metadata?.userId !== userId) return null;
  if (session.payment_status === "paid" || session.payment_status === "no_payment_required") await fulfillOrder(orderId);
  return orderId;
}

export async function handleStripeEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const s = event.data.object;
      const orderId = s.metadata?.orderId;
      if (orderId && (s.payment_status === "paid" || s.payment_status === "no_payment_required")) await fulfillOrder(orderId);
      break;
    }
    case "checkout.session.expired":
    case "checkout.session.async_payment_failed": {
      const orderId = event.data.object.metadata?.orderId;
      if (orderId) {
        const db = await getDb();
        await db
          .update(schema.order)
          .set({ status: "failed" })
          .where(and(eq(schema.order.id, orderId), eq(schema.order.status, "pending")));
      }
      break;
    }
    case "charge.refunded": {
      const charge = event.data.object;
      let orderId = charge.metadata?.orderId;
      if (!orderId && typeof charge.payment_intent === "string") {
        const pi = await (await getStripe()).paymentIntents.retrieve(charge.payment_intent);
        orderId = pi.metadata?.orderId;
      }
      if (orderId && charge.refunded) {
        const db = await getDb();
        await db.update(schema.order).set({ status: "refunded" }).where(eq(schema.order.id, orderId));
        await db.delete(schema.purchase).where(eq(schema.purchase.orderId, orderId));
        revalidateTag(STATS_TAG, { expire: 0 });
      }
      break;
    }
  }
}
