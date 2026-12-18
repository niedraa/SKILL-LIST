/**
 * Creates (or updates) the Stripe webhook endpoint for a deployment and prints its signing secret.
 *   STRIPE_SECRET_KEY=sk_live_... npx tsx scripts/stripe-setup.ts https://your-domain.com
 */
import Stripe from "stripe";

const EVENTS: Stripe.WebhookEndpointCreateParams.EnabledEvent[] = [
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
  "checkout.session.async_payment_failed",
  "checkout.session.expired",
  "charge.refunded",
];

async function main() {
  const key = process.env.STRIPE_SECRET_KEY;
  const site = process.argv[2]?.replace(/\/$/, "");
  if (!key || !site || !/^https:\/\//.test(site)) {
    console.error("Usage: STRIPE_SECRET_KEY=sk_... npx tsx scripts/stripe-setup.ts https://your-domain.com");
    process.exit(1);
  }
  const stripe = new Stripe(key);
  const url = `${site}/api/stripe/webhook`;
  const existing = (await stripe.webhookEndpoints.list({ limit: 100 })).data.find((w) => w.url === url);
  if (existing) {
    await stripe.webhookEndpoints.update(existing.id, { enabled_events: EVENTS, disabled: false });
    console.log(`✓ Updated webhook ${existing.id} → ${url}`);
    console.log("  The signing secret is unchanged (Dashboard → Developers → Webhooks → reveal secret).");
    return;
  }
  const created = await stripe.webhookEndpoints.create({ url, enabled_events: EVENTS, description: "Yoda Skills orders" });
  console.log(`✓ Created webhook ${created.id} → ${url}`);
  console.log(`\nSet this environment variable on your host (shown once):\nSTRIPE_WEBHOOK_SECRET=${created.secret}`);
  console.log(`\nMode: ${key.startsWith("sk_live_") ? "LIVE" : "TEST"}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
