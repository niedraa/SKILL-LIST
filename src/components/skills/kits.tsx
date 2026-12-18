"use client";
/* eslint-disable @next/next/no-img-element -- pre-sized static proof assets */

import { toast } from "sonner";
import { categories, categoryBySlug } from "@/content/categories";
import type { CategorySlug } from "@/content/types";
import type { SkillSummary } from "@/lib/skill-types";
import { useCart } from "@/lib/local-store";
import { openCartDrawer } from "@/components/layout/cart-drawer";
import { categoryCode } from "@/lib/format";
import { useLocale } from "@/i18n/locale";

function useAddKit() {
  const cart = useCart();
  const { t } = useLocale();
  return (slugs: string[], name: string) => {
    const fresh = slugs.filter((s) => !cart.has(s));
    cart.addMany(slugs);
    if (fresh.length) openCartDrawer();
    else toast(t("kits.already", { name }));
  };
}

/** One row of "complete kits" (all skills of a craft), shown on the untouched catalogue. */
export function KitsRow({ skills }: { skills: SkillSummary[] }) {
  const add = useAddKit();
  const { t, price } = useLocale();
  const kits = categories
    .map((c) => ({ c, items: skills.filter((s) => s.category === c.slug && s.source === "official") }))
    .filter((k) => k.items.length >= 3);
  if (!kits.length) return null;
  return (
    <section className="mb-12" aria-label={t("kits.rowAria")} data-testid="kits">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-[17px] font-semibold tracking-[-0.02em]">{t("kits.rowTitle")}</h2>
        <span className="meta hidden sm:inline">{t("kits.scroll")}</span>
      </div>
      <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3">
        {kits.map(({ c, items }) => {
          const thumbs = items.filter((s) => s.proof?.thumb).slice(0, 3);
          const verified = items.filter((s) => s.proof).length;
          return (
            <article key={c.slug} className="card-soft group flex w-[17.5rem] shrink-0 snap-start flex-col overflow-hidden transition-shadow hover:shadow-md">
              <div className="relative grid h-28 grid-cols-3 gap-px overflow-hidden bg-border">
                {thumbs.length ? (
                  thumbs.map((s) => <img key={s.slug} src={s.proof!.thumb!.src} alt="" loading="lazy" decoding="async" className="plate-photo size-full object-cover object-top" />)
                ) : (
                  <span className="col-span-3 grid place-items-center bg-bg-sunken text-3xl font-semibold tracking-tight text-muted">{categoryCode[c.slug]}</span>
                )}
                <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11.5px] font-medium shadow-sm backdrop-blur">{t("kits.codeKit", { code: categoryCode[c.slug] })}</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-[15px] font-semibold tracking-tight">{t(`cat.${c.slug}`)}</h3>
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted">{t(`cat.${c.slug}_short`)}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                  <div className="text-[11.5px] leading-5 text-muted">
                    <div>
                      {t("kits.skills", { n: items.length })}
                      {verified ? ` · ${t("kits.verified", { n: verified })}` : ""}
                    </div>
                    <div className="text-[1.05rem] font-semibold tracking-tight text-fg" suppressHydrationWarning>
                      {price("skill", items.length)}
                    </div>
                  </div>
                  <button type="button" onClick={() => add(items.map((s) => s.slug), t(`cat.${c.slug}`))} className="h-9 rounded-full bg-fg px-4 text-[12.5px] font-medium text-bg transition-opacity hover:opacity-90" data-testid="add-kit">
                    {t("kits.addKit")}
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
  const { t, price } = useLocale();
  const c = categoryBySlug[category];
  const items = skills.filter((s) => s.category === category && s.source === "official");
  if (items.length < 3) return null;
  return (
    <div className="card-soft mb-8 flex flex-wrap items-center justify-between gap-4 px-6 py-5" data-testid="kit-banner">
      <div>
        <div className="eyebrow !text-[11px]">{t("kits.complete", { name: t(`cat.${c.slug}`) })}</div>
        <div className="mt-1.5 text-[15.5px] font-semibold tracking-tight" suppressHydrationWarning>
          {t("kits.bannerAll", { n: items.length })} · {price("skill", items.length)} <span className="font-normal text-muted">· {t("kits.bannerRest")}</span>
        </div>
      </div>
      <button type="button" onClick={() => add(items.map((s) => s.slug), t(`cat.${c.slug}`))} className="h-10 rounded-full bg-fg px-5 text-[13px] font-medium text-bg transition-opacity hover:opacity-90" data-testid="add-kit">
        {t("kits.addAll", { n: items.length })}
      </button>
    </div>
  );
}
