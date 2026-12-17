import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ownsSkill } from "@/lib/purchases";

export const dynamic = "force-dynamic";

/** Reviews for a skill + whether the caller may review. Loaded client-side so skill pages stay static. */
export async function GET(_req: Request, ctx: RouteContext<"/api/reviews/[slug]">) {
  const { slug } = await ctx.params;
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return Response.json({ error: "bad_slug" }, { status: 400 });
  const db = await getDb();
  const rows = await db
    .select({ id: schema.review.id, userId: schema.review.userId, rating: schema.review.rating, title: schema.review.title, body: schema.review.body, createdAt: schema.review.createdAt, name: schema.user.name })
    .from(schema.review)
    .innerJoin(schema.user, eq(schema.user.id, schema.review.userId))
    .where(eq(schema.review.skillSlug, slug))
    .orderBy(desc(schema.review.createdAt))
    .limit(50);
  const user = await getCurrentUser();
  const canReview = user ? await ownsSkill(user.id, slug) : false;
  const mine = user ? rows.find((r) => r.userId === user.id) : undefined;
  return Response.json(
    {
      signedIn: !!user,
      canReview,
      mine: mine ? { rating: mine.rating, title: mine.title ?? "", body: mine.body } : null,
      reviews: rows.map((r) => ({ id: r.id, rating: r.rating, title: r.title, body: r.body, name: r.name, createdAt: r.createdAt.toISOString() })),
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
