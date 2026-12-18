import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { collections, resolveCollection } from "@/content/collections";
import { getOfficialSkills, summarize } from "@/lib/catalog";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
import { AddAllButton } from "@/components/skills/add-all-button";
import { formatMoney, priceOf } from "@/lib/pricing";
import { T } from "@/i18n/locale";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  return c ? { title: `${c.title} — Claude Skills collection`, description: c.description, alternates: { canonical: `/collections/${c.slug}` } } : {};
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const c = collections.find((x) => x.slug === slug);
  if (!c) notFound();
  const items = resolveCollection(c, getOfficialSkills());
  return (
    <div className="container-page pb-20">
      <header className="flex flex-col items-start gap-6 pb-10 pt-12 md:flex-row md:items-end md:justify-between md:pt-16">
        <div className="max-w-2xl">
          <Link href="/collections" className="eyebrow transition-colors hover:text-fg">
            <T k="collections.eyebrow" />
          </Link>
          <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{c.title}</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-muted">{c.description}</p>
        </div>
        <div className="shrink-0">
          <AddAllButton
            slugs={items.map((s) => s.slug)}
            count={items.length}
            label={`Add all ${items.length} — ${formatMoney(priceOf("skill", "EUR") * items.length, "EUR")}`}
          />
        </div>
      </header>
      <SkillGrid>
        {items.map((s) => (
          <SkillCard key={s.slug} skill={summarize(s)} />
        ))}
      </SkillGrid>
    </div>
  );
}
