import { connection } from "next/server";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ownsSkill } from "@/lib/purchases";
import { formatDate } from "@/lib/utils";
import { ReviewForm } from "./review-form";
import Link from "next/link";

export function Stars({ value, size = "text-sm" }: { value: number; size?: string }) {
  return (
    <span className={`font-mono tracking-[0.1em] ${size}`} aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {"★★★★★".slice(0, Math.round(value))}
      <span className="text-border">{"★★★★★".slice(Math.round(value))}</span>
    </span>
  );
}

export async function Reviews({ slug }: { slug: string }) {
  await connection();
  const db = await getDb();
  const rows = await db
    .select({ r: schema.review, name: schema.user.name })
    .from(schema.review)
    .innerJoin(schema.user, eq(schema.user.id, schema.review.userId))
    .where(eq(schema.review.skillSlug, slug))
    .orderBy(desc(schema.review.createdAt))
    .limit(50);
  const user = await getCurrentUser();
  const canReview = user ? await ownsSkill(user.id, slug) : false;
  const mine = user ? rows.find((x) => x.r.userId === user.id)?.r : undefined;
  const avg = rows.length ? rows.reduce((a, x) => a + x.r.rating, 0) / rows.length : 0;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: rows.filter((x) => x.r.rating === n).length }));

  return (
    <div className="grid gap-8 md:grid-cols-[220px_1fr]">
      <div>
        {rows.length ? (
          <>
            <div className="font-mono text-5xl tracking-tight">{avg.toFixed(1)}</div>
            <Stars value={avg} />
            <div className="mt-1 text-sm text-muted">{rows.length} verified review{rows.length > 1 ? "s" : ""}</div>
            <div className="mt-5 space-y-1.5">
              {dist.map((d) => (
                <div key={d.n} className="flex items-center gap-2 text-xs text-muted">
                  <span className="w-3">{d.n}</span>
                  <div className="h-1 flex-1 bg-border">
                    <div className="h-full bg-fg" style={{ width: `${(d.c / rows.length) * 100}%` }} />
                  </div>
                  <span className="w-5 text-right tabular-nums">{d.c}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-sm text-muted">No reviews yet. Buyers can leave the first one.</div>
        )}
      </div>
      <div className="space-y-4">
        {canReview ? (
          <ReviewForm slug={slug} initial={mine ? { rating: mine.rating, title: mine.title ?? "", body: mine.body } : undefined} />
        ) : (
          <p className="border border-border px-4 py-3 text-sm text-muted">
            Only verified buyers can review. {!user && (<><Link href="/sign-in" className="text-fg underline underline-offset-4">Sign in</Link> if you own this skill.</>)}
          </p>
        )}
        {rows.map(({ r, name }) => (
          <article key={r.id} className="border-t border-border pt-5" data-testid="review">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div>
                  <div className="text-sm font-medium">{name}</div>
                  <div className="text-xs text-muted">Verified buyer · {formatDate(r.createdAt)}</div>
                </div>
              </div>
              <Stars value={r.rating} size="text-xs" />
            </div>
            {r.title && <h4 className="mt-3 text-sm font-semibold">{r.title}</h4>}
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-fg-soft">{r.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
