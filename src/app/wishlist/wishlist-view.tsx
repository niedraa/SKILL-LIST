"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/local-store";
import { loadIndex } from "@/components/layout/command-palette";
import type { SkillSummary } from "@/lib/skill-types";
import { SkillCard } from "@/components/skills/skill-card";
import { AddAllButton } from "@/components/skills/add-all-button";
import { ButtonLink } from "@/components/ui/button";
import { useOwned } from "@/lib/client-data";

export function WishlistView() {
  const w = useWishlist();
  const owned = useOwned();
  const [index, setIndex] = useState<SkillSummary[] | null>(null);
  useEffect(() => {
    loadIndex().then(setIndex);
  }, []);
  if (!index) return <div className="skeleton h-64" />;
  const items = w.items.map((s) => index.find((x) => x.slug === s)).filter((s): s is SkillSummary => !!s);
  if (!items.length)
    return (
      <div className="surface grid place-items-center px-6 py-24 text-center">
        <Heart className="size-10 text-muted" />
        <h2 className="mt-5 text-xl font-semibold">Nothing saved yet</h2>
        <p className="mt-2 text-sm text-muted">Tap the heart on any skill to keep it here.</p>
        <ButtonLink href="/skills" className="mt-7">
          Browse skills
        </ButtonLink>
      </div>
    );
  const buyable = items.filter((s) => !owned.has(s.slug));
  return (
    <>
      {buyable.length > 1 && (
        <div className="mb-6">
          <AddAllButton slugs={buyable.map((s) => s.slug)} label={`Add ${buyable.length} to cart`} />
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((s) => (
          <SkillCard key={s.slug} skill={s} owned={owned.has(s.slug)} />
        ))}
      </div>
    </>
  );
}
