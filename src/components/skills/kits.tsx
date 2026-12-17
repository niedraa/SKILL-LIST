"use client";
/* eslint-disable @next/next/no-img-element -- pre-sized static proof assets */

import { toast } from "sonner";
import { categories, categoryBySlug } from "@/content/categories";
import type { CategorySlug } from "@/content/types";
import type { SkillSummary } from "@/lib/skill-types";
import { PRICE_CENTS } from "@/lib/config";
import { useCart } from "@/lib/local-store";
import { openCartDrawer } from "@/components/layout/cart-drawer";
import { categoryCode } from "@/lib/format";

const euros = (cents: number) => `€${(cents / 100).toFixed(2)}`;

function useAddKit() {
  const cart = useCart();
  return (slugs: string[], name: string) => {
    const fresh = slugs.filter((s) => !cart.has(s));
    cart.addMany(slugs);
    if (fresh.length) openCartDrawer();
    else toast(`The ${name} kit is already in your cart`);
  };
}

/** One row of "complete kits" (all skills of a craft), shown on the untouched catalogue. */
export function KitsRow({ skills }: { skills: SkillSummary[] }) {
  const add = useAddKit();
  const kits = categories
    .map((c) => ({ c, items: skills.filter((s) => s.category === c.slug && s.source === "official") }))
    .filter((k) => k.items.length >= 3);
  if (!kits.length) return null;
  return (
    <section className="mb-12" aria-label="Complete kits" data-testid="kits">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="meta text-fg">Complete kits — every skill of a craft</h2>
        <span className="meta hidden sm:inline">Scroll →</span>
      </div>
      <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3">
        {kits.map(({ c, items }) => {
          const thumbs = items.filter((s) => s.proof?.thumb).slice(0, 3);
          const verified = items.filter((s) => s.proof).length;
          return (
            <article key={c.slug} className="lift group flex w-[17.5rem] shrink-0 snap-start flex-col border border-border bg-bg-elev">
              <div className="relative grid h-28 grid-cols-3 gap-px overflow-hidden border-b border-border bg-border">
                {thumbs.length ? (
                  thumbs.map((s) => <img key={s.slug} src={s.proof!.thumb!.src} alt="" loading="lazy" decoding="async" className="plate-photo size-full object-cover object-top" />)
                ) : (
                  <span className="col-span-3 grid place-items-center bg-bg-sunken font-display text-3xl text-muted">{categoryCode[c.slug]}</span>
                )}
                <span className="absolute left-2 top-2 border border-fg bg-bg-elev px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]">{categoryCode[c.slug]} kit</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[15px] font-medium tracking-tight">{c.name}</h3>
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted">{c.short}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                  <div className="font-mono text-[10.5px] leading-5 text-muted">
                    <div>
                      {items.length} skills{verified ? ` · ${verified} verified` : ""}
                    </div>
                    <div className="font-display text-[1.05rem] text-fg">{euros(items.length * PRICE_CENTS)}</div>
                  </div>
                  <button type="button" onClick={() => add(items.map((s) => s.slug), c.name)} className="h-9 bg-fg px-3 text-[12.5px] text-bg transition-opacity hover:opacity-90" data-testid="add-kit">
                    Add kit
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/** Banner shown when browsing one craft: add the whole craft in one click. */
export function KitBanner({ category, skills }: { category: CategorySlug; skills: SkillSummary[] }) {
  const add = useAddKit();
  const c = categoryBySlug[category];
  const items = skills.filter((s) => s.category === category && s.source === "official");
  if (items.length < 3) return null;
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-fg bg-fg px-5 py-4 text-bg" data-testid="kit-banner">
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-bg/60">The complete {c.name} kit</div>
        <div className="mt-1 text-[15px] font-medium tracking-tight">
          All {items.length} skills · {euros(items.length * PRICE_CENTS)} · each with its own verified run
        </div>
      </div>
      <button type="button" onClick={() => add(items.map((s) => s.slug), c.name)} className="h-10 bg-bg px-4 text-[13px] text-fg transition-opacity hover:opacity-90" data-testid="add-kit">
        Add all {items.length} to cart
      </button>
    </div>
  );
}
