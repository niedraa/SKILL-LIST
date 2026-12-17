"use server";

import { refresh, revalidateTag } from "next/cache";
import { z } from "zod";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { ownsSkill } from "@/lib/purchases";
import { newId } from "@/lib/ids";
import { STATS_TAG } from "@/lib/stats";

const Review = z.object({
  slug: z.string().regex(/^[a-z0-9-]{1,80}$/),
  rating: z.coerce.number().int().min(1).max(5),
  title: z.string().trim().max(100).optional().default(""),
  body: z.string().trim().min(10, "Please write at least 10 characters.").max(2000),
});

export type ReviewState = { ok?: boolean; error?: string };

export async function submitReview(_: ReviewState, form: FormData): Promise<ReviewState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Please sign in to leave a review." };
  const parsed = Review.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid review." };
  const { slug, rating, title, body } = parsed.data;
  if (!(await ownsSkill(user.id, slug))) return { error: "Only buyers can review this skill." };
  const db = await getDb();
  const [existing] = await db
    .select({ id: schema.review.id })
    .from(schema.review)
    .where(and(eq(schema.review.userId, user.id), eq(schema.review.skillSlug, slug)));
  if (existing) {
    await db.update(schema.review).set({ rating, title: title || null, body, updatedAt: new Date() }).where(eq(schema.review.id, existing.id));
  } else {
    await db.insert(schema.review).values({ id: newId("rev_"), userId: user.id, skillSlug: slug, rating, title: title || null, body });
  }
  revalidateTag(STATS_TAG, { expire: 0 });
  refresh();
  return { ok: true };
}

export async function deleteReview(slug: string): Promise<ReviewState> {
  const user = await getCurrentUser();
  if (!user) return { error: "Not signed in." };
  const db = await getDb();
  await db.delete(schema.review).where(and(eq(schema.review.userId, user.id), eq(schema.review.skillSlug, slug)));
  revalidateTag(STATS_TAG, { expire: 0 });
  refresh();
  return { ok: true };
}
