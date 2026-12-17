import { beforeAll, describe, expect, it } from "vitest";
import Stripe from "stripe";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { getOfficialSkills } from "@/lib/catalog";
import { PRICE_CENTS } from "@/lib/config";

const WHSEC = "whsec_test_secret_for_unit_tests";

beforeAll(() => {
  process.env.STRIPE_SECRET_KEY = "sk_test_dummy";
  process.env.STRIPE_WEBHOOK_SECRET = WHSEC;
});

function signed(event: object) {
  const payload = JSON.stringify(event);
  const header = new Stripe("sk_test_dummy").webhooks.generateTestHeaderString({ payload, secret: WHSEC });
  return new Request("http://localhost/api/stripe/webhook", { method: "POST", body: payload, headers: { "stripe-signature": header } });
}

describe("Stripe webhook", () => {
  it("rejects bad signatures", async () => {
    const { POST } = await import("@/app/api/stripe/webhook/route");
    const res = await POST(new Request("http://localhost/api/stripe/webhook", { method: "POST", body: "{}", headers: { "stripe-signature": "t=1,v1=bad" } }));
    expect(res.status).toBe(400);
  });

  it("fulfills a paid checkout session exactly once", async () => {
    const { POST } = await import("@/app/api/stripe/webhook/route");
    const db = await getDb();
    await db.insert(schema.user).values({ id: "u_stripe", email: "stripe@example.com", name: "S" }).onConflictDoNothing();
    const slug = getOfficialSkills()[5].slug;
    await db.insert(schema.order).values({ id: "ord_stripe", userId: "u_stripe", items: [slug], totalCents: PRICE_CENTS, provider: "stripe", providerSessionId: "cs_test_1" });
    const event = {
      id: "evt_1",
      object: "event",
      type: "checkout.session.completed",
      data: { object: { id: "cs_test_1", object: "checkout.session", payment_status: "paid", metadata: { orderId: "ord_stripe", userId: "u_stripe" } } },
    };
    expect((await POST(signed(event))).status).toBe(200);
    expect((await POST(signed(event))).status).toBe(200); // Stripe retries must be idempotent
    const [o] = await db.select().from(schema.order).where(eq(schema.order.id, "ord_stripe"));
    expect(o.status).toBe("paid");
    const p = await db.select().from(schema.purchase).where(eq(schema.purchase.userId, "u_stripe"));
    expect(p.map((x) => x.skillSlug)).toEqual([slug]);
  });

  it("marks expired sessions as failed", async () => {
    const { POST } = await import("@/app/api/stripe/webhook/route");
    const db = await getDb();
    await db.insert(schema.order).values({ id: "ord_exp", userId: "u_stripe", items: [getOfficialSkills()[6].slug], totalCents: PRICE_CENTS, provider: "stripe" });
    const event = { id: "evt_2", object: "event", type: "checkout.session.expired", data: { object: { id: "cs_x", object: "checkout.session", metadata: { orderId: "ord_exp" } } } };
    expect((await POST(signed(event))).status).toBe(200);
    const [o] = await db.select().from(schema.order).where(eq(schema.order.id, "ord_exp"));
    expect(o.status).toBe("failed");
  });
});
