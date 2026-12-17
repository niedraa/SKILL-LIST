import { beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { createCheckout, fulfillOrder, CheckoutError } from "@/lib/payments";
import { getOfficialSkills } from "@/lib/catalog";
import { ownsSkill, getOwnedSlugs } from "@/lib/purchases";
import { PRICE_CENTS } from "@/lib/config";

const user = { id: "u_test", email: "buyer@example.com", name: "Buyer" };

beforeAll(async () => {
  const db = await getDb();
  await db.insert(schema.user).values({ id: user.id, email: user.email, name: user.name }).onConflictDoNothing();
});

describe("checkout (demo mode)", () => {
  it("creates a paid order and grants purchases", async () => {
    const [a, b] = getOfficialSkills();
    const { url, orderId } = await createCheckout(user, [a.slug, b.slug, a.slug, "does-not-exist"]);
    expect(url).toBe(`/checkout/success?order=${orderId}`);
    const db = await getDb();
    const [order] = await db.select().from(schema.order).where(eq(schema.order.id, orderId));
    expect(order.status).toBe("paid");
    expect(order.items).toEqual([a.slug, b.slug]);
    expect(order.totalCents).toBe(2 * PRICE_CENTS);
    expect(await ownsSkill(user.id, a.slug)).toBe(true);
  });

  it("never charges twice for owned skills", async () => {
    const [a, , c] = getOfficialSkills();
    const { orderId } = await createCheckout(user, [a.slug, c.slug]);
    const db = await getDb();
    const [order] = await db.select().from(schema.order).where(eq(schema.order.id, orderId));
    expect(order.items).toEqual([c.slug]);
    await expect(createCheckout(user, [a.slug])).rejects.toBeInstanceOf(CheckoutError);
  });

  it("fulfillment is idempotent", async () => {
    const [, , , d] = getOfficialSkills();
    const db = await getDb();
    await db.insert(schema.order).values({ id: "ord_manual", userId: user.id, items: [d.slug], totalCents: PRICE_CENTS, provider: "stripe" });
    expect(await fulfillOrder("ord_manual")).toBe(true);
    expect(await fulfillOrder("ord_manual")).toBe(false);
    expect((await getOwnedSlugs(user.id)).filter((s) => s === d.slug)).toHaveLength(1);
  });

  it("rejects empty carts", async () => {
    await expect(createCheckout(user, [])).rejects.toThrow(/empty/);
  });
});
