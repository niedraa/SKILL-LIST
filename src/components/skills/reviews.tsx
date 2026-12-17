"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { formatDate } from "@/lib/utils";
import { ReviewForm } from "./review-form";

type Review = { id: string; rating: number; title: string | null; body: string; createdAt: string; name: string };
type Data = { signedIn: boolean; canReview: boolean; mine: { rating: number; title: string; body: string } | null; reviews: Review[] };

export function Stars({ value, size = "text-sm" }: { value: number; size?: string }) {
  return (
    <span className={`font-mono tracking-[0.1em] ${size}`} aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {"★★★★★".slice(0, Math.round(value))}
      <span className="text-border">{"★★★★★".slice(Math.round(value))}</span>
    </span>
  );
}

/** Client-loaded so the skill page itself can be served as a static file. */
export function Reviews({ slug }: { slug: string }) {
  const [data, setData] = useState<Data | null>(null);
  const load = useCallback(() => {
    fetch(`/api/reviews/${slug}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Data | null) => setData(d ?? { signedIn: false, canReview: false, mine: null, reviews: [] }))
      .catch(() => setData({ signedIn: false, canReview: false, mine: null, reviews: [] }));
  }, [slug]);
  useEffect(load, [load]);

  if (!data) return <div className="skeleton h-32" />;
  const rows = data.reviews;
  const avg = rows.length ? rows.reduce((a, x) => a + x.rating, 0) / rows.length : 0;
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: rows.filter((x) => x.rating === n).length }));

  return (
    <div className="grid gap-8 md:grid-cols-[220px_1fr]">
      <div>
        {rows.length ? (
          <>
            <div className="font-display text-4xl">{avg.toFixed(1)}</div>
            <Stars value={avg} />
            <div className="mt-1 text-sm text-muted">
              {rows.length} verified review{rows.length > 1 ? "s" : ""}
            </div>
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
        {data.canReview ? (
          <ReviewForm slug={slug} initial={data.mine ?? undefined} onSaved={load} />
        ) : (
          <p className="border border-border px-4 py-3 text-sm text-muted">
            Only verified buyers can review.{" "}
            {!data.signedIn && (
              <>
                <Link href="/sign-in" className="text-fg underline underline-offset-4">
                  Sign in
                </Link>{" "}
                if you own this skill.
              </>
            )}
          </p>
        )}
        {rows.map((r) => (
          <article key={r.id} className="border-t border-border pt-5" data-testid="review">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-medium">{r.name}</div>
                <div className="text-xs text-muted">Verified buyer · {formatDate(r.createdAt)}</div>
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
