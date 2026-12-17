"use client";

import { useActionState, useEffect, useState } from "react";
import { submitReview, type ReviewState } from "@/app/actions/reviews";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/field";
import { cn } from "@/lib/utils";

export function ReviewForm({ slug, initial, onSaved }: { slug: string; initial?: { rating: number; title: string; body: string }; onSaved?: () => void }) {
  const [state, action, pending] = useActionState<ReviewState, FormData>(submitReview, {});
  useEffect(() => {
    if (state.ok) onSaved?.();
  }, [state, onSaved]);
  const [rating, setRating] = useState(initial?.rating ?? 5);
  const [hover, setHover] = useState(0);
  return (
    <form action={action} className="space-y-3 border border-fg p-5" data-testid="review-form">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">{initial ? "Update your review" : "Write a review"}</h3>
        <div className="flex" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              type="button"
              key={i}
              role="radio"
              aria-checked={rating === i}
              aria-label={`${i} star${i > 1 ? "s" : ""}`}
              onMouseEnter={() => setHover(i)}
              onClick={() => setRating(i)}
              className="p-0.5"
            >
              <span className={cn("font-mono text-lg", i <= (hover || rating) ? "text-fg" : "text-border")}>★</span>
            </button>
          ))}
        </div>
      </div>
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="rating" value={rating} />
      <Input name="title" placeholder="Title (optional)" defaultValue={initial?.title} maxLength={100} />
      <Textarea name="body" required minLength={10} maxLength={2000} rows={3} placeholder="What did this skill help you achieve?" defaultValue={initial?.body} />
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs" role="status">
          {state.error ?? (state.ok ? "Thanks! Your review is live." : "")}
        </p>
        <Button type="submit" size="sm" loading={pending}>
          {initial ? "Update" : "Publish review"}
        </Button>
      </div>
    </form>
  );
}
