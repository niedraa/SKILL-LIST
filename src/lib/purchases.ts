import "server-only";
import { and, eq, inArray } from "drizzle-orm";
import { getDb, schema } from "./db";

export async function getOwnedSlugs(userId: string): Promise<string[]> {
  const db = await getDb();
  const rows = await db.select({ slug: schema.purchase.skillSlug }).from(schema.purchase).where(eq(schema.purchase.userId, userId));
  return rows.map((r) => r.slug);
}

export async function ownsSkill(userId: string, slug: string): Promise<boolean> {
  const db = await getDb();
  const rows = await db
    .select({ slug: schema.purchase.skillSlug })
    .from(schema.purchase)
    .where(and(eq(schema.purchase.userId, userId), eq(schema.purchase.skillSlug, slug)))
    .limit(1);
  if (rows.length) return true;
  // Creators always own the skills they authored.
  const authored = await db
    .select({ id: schema.workshopSkill.id })
    .from(schema.workshopSkill)
    .where(and(eq(schema.workshopSkill.authorId, userId), eq(schema.workshopSkill.slug, slug)))
    .limit(1);
  return authored.length > 0;
}

export async function ownedAmong(userId: string, slugs: string[]): Promise<Set<string>> {
  if (!slugs.length) return new Set();
  const db = await getDb();
  const rows = await db
    .select({ slug: schema.purchase.skillSlug })
    .from(schema.purchase)
    .where(and(eq(schema.purchase.userId, userId), inArray(schema.purchase.skillSlug, slugs)));
  return new Set(rows.map((r) => r.slug));
}
