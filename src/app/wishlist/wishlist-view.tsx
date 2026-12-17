"use client";

import { useEffect, useState } from "react";
import { useWishlist } from "@/lib/local-store";
import { loadIndex } from "@/components/layout/command-palette";
import type { SkillSummary } from "@/lib/skill-types";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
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
      <div className="border border-border px-6 py-24 text-center">
        <h2 className="text-xl tracking-[-0.025em]">Nothing saved yet.</h2>
        <p className="mt-2 text-sm text-muted">Press “Save” on any skill page to keep it here.</p>
        <ButtonLink href="/" className="mt-7">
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
      <SkillGrid>
        {items.map((s) => (
          <SkillCard key={s.slug} skill={s} owned={owned.has(s.slug)} />
        ))}
      </SkillGrid>
    </>
  );
}
