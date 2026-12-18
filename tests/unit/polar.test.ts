import { createHmac } from "node:crypto";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { eq } from "drizzle-orm";
import { verifyPolarWebhook } from "@/lib/polar";
import { getDb, schema } from "@/lib/db";
import { createCheckout, handlePolarEvent, paymentsMode, syncPolarCheckout } from "@/lib/payments";
import { getOfficialSkills } from "@/lib/catalog";
import { ownsSkill } from "@/lib/purchases";
import { PRICE_CENTS } from "@/lib/config";
import { priceOf } from "@/lib/pricing";

const SECRET = "polar_whs_test_secret_value";

function sign(body: string, id = "msg_1", ts = Math.floor(Date.now() / 1000)) {
  const sig = createHmac("sha256", Buffer.from(SECRET, "utf8")).update(`${id}.${ts}.${body}`).digest("base64");
  return new Headers({ "webhook-id": id, "webhook-timestamp": String(ts), "webhook-signature": `v1,${sig}` });
}

describe("Polar webhook signature (Standard Webhooks)", () => {
  const body = JSON.stringify({ type: "order.paid", data: { id: "o1" } });
  it("accepts a valid signature", async () => {
    expect(await verifyPolarWebhook(body, sign(body), SECRET)).toBe(true);
  });
  it("rejects a tampered body, wrong secret and stale timestamp", async () => {
    expect(await verifyPolarWebhook(body + " ", sign(body), SECRET)).toBe(false);
    expect(await verifyPolarWebhook(body, sign(body), "other")).toBe(false);
    expect(await verifyPolarWebhook(body, sign(body, "m", Math.floor(Date.now() / 1000) - 3600), SECRET)).toBe(false);
    expect(await verifyPolarWebhook(body, new Headers(), SECRET)).toBe(false);
  });
});

describe("Polar checkout flow", () => {
  const user = { id: "u_polar", email: "polar@example.com", name: "Polar Buyer" };
  const calls: { url: string; body: unknown }[] = [];

  beforeAll(async () => {
    const db = await getDb();
    await db.insert(schema.user).values({ id: user.id, email: user.email, name: user.name }).onConflictDoNothing();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("creates a fixed-price Polar checkout for the cart, then fulfils on order.paid and revokes on full refund", async () => {
    vi.stubEnv("POLAR_ACCESS_TOKEN", "polar_oat_test");
    vi.stubEnv("POLAR_PRODUCT_ID", "11111111-1111-1111-1111-111111111111");
    expect(paymentsMode()).toBe("polar");
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)) });
      return new Response(JSON.stringify({ id: "22222222-2222-2222-2222-222222222222", url: "https://polar.sh/checkout/x", status: "open", metadata: {} }), { status: 201 });
    });
    const skills = getOfficialSkills().slice(40, 43);
    const { url, orderId } = await createCheckout(user, skills.map((s) => s.slug));
    expect(url).toBe("https://polar.sh/checkout/x");
    const sent = calls[0].body as { prices: Record<string, { price_amount: number; amount_type: string }[]>; metadata: { orderId: string } };
    expect(calls[0].url).toBe("https://api.polar.sh/v1/checkouts/");
    expect(sent.prices["11111111-1111-1111-1111-111111111111"][0]).toMatchObject({ amount_type: "fixed", price_amount: 3 * PRICE_CENTS });
    expect(sent.metadata.orderId).toBe(orderId);
    expect(await ownsSkill(user.id, skills[0].slug)).toBe(false);

    await handlePolarEvent({ type: "order.paid", data: { metadata: { orderId } } });
    expect(await ownsSkill(user.id, skills[0].slug)).toBe(true);

    await handlePolarEvent({ type: "order.refunded", data: { metadata: { orderId }, refunded_amount: 897, total_amount: 897 } });
    const db = await getDb();
    const [o] = await db.select().from(schema.order).where(eq(schema.order.id, orderId));
    expect(o.status).toBe("refunded");
    expect(await ownsSkill(user.id, skills[0].slug)).toBe(false);
  });

  it("charges in the visitor's currency (JPY) with the required EUR entry, and stores the order in that currency", async () => {
    vi.stubEnv("POLAR_ACCESS_TOKEN", "polar_oat_test");
    vi.stubEnv("POLAR_PRODUCT_ID", "11111111-1111-1111-1111-111111111111");
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)) });
      return new Response(JSON.stringify({ id: "33333333-3333-3333-3333-333333333333", url: "https://polar.sh/checkout/jp", status: "open", metadata: {} }), { status: 201 });
    });
    calls.length = 0;
    const skills = getOfficialSkills().slice(50, 52);
    const { orderId } = await createCheckout(user, skills.map((s) => s.slug), "jpy");
    const sent = calls[0].body as { currency: string; prices: Record<string, { price_amount: number; price_currency: string }[]> };
    expect(sent.currency).toBe("jpy");
    const entries = sent.prices["11111111-1111-1111-1111-111111111111"];
    expect(entries).toEqual([
      expect.objectContaining({ price_currency: "jpy", price_amount: 2 * priceOf("skill", "JPY") }),
      expect.objectContaining({ price_currency: "eur" }),
    ]);
    const db = await getDb();
    const [o] = await db.select().from(schema.order).where(eq(schema.order.id, orderId));
    expect(o.currency).toBe("jpy");
    expect(o.totalCents).toBe(900);
  });

  it("falls back to EUR for an unknown currency", async () => {
    vi.stubEnv("POLAR_ACCESS_TOKEN", "polar_oat_test");
    vi.stubEnv("POLAR_PRODUCT_ID", "11111111-1111-1111-1111-111111111111");
    vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
      calls.push({ url, body: JSON.parse(String(init.body)) });
      return new Response(JSON.stringify({ id: "44444444-4444-4444-4444-444444444444", url: "u", status: "open", metadata: {} }), { status: 201 });
    });
    calls.length = 0;
    await createCheckout(user, [getOfficialSkills()[60].slug], "xyz");
    const sent = calls[0].body as { currency: string; prices: Record<string, unknown[]> };
    expect(sent.currency).toBe("eur");
    expect(sent.prices["11111111-1111-1111-1111-111111111111"]).toHaveLength(1);
  });

  it("success-page sync only trusts a succeeded checkout of the same user", async () => {
    vi.stubEnv("POLAR_ACCESS_TOKEN", "polar_oat_test");
    vi.stubEnv("POLAR_PRODUCT_ID", "11111111-1111-1111-1111-111111111111");
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ id: "c", url: "u", status: "succeeded", metadata: { orderId: "ord_x", userId: "someone_else" } })));
    expect(await syncPolarCheckout("33333333-3333-3333-3333-333333333333", user.id)).toBeNull();
    expect(await syncPolarCheckout("not-a-uuid", user.id)).toBeNull();
  });
});
