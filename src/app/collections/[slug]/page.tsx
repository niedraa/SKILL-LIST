import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { collections, resolveCollection } from "@/content/collections";
import { getAllSkills } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";
import { SkillCard } from "@/components/skills/skill-card";
import { AddAllButton } from "@/components/skills/add-all-button";
import { LazyScene } from "@/components/three/lazy-scene";
import { formatPrice, PRICE_CENTS } from "@/lib/config";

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
  const items = resolveCollection(c, await getAllSkills());
  return (
    <div className="container-page">
      <section className="relative mt-8 overflow-hidden rounded-[2rem] border border-border bg-card px-7 py-14 md:px-12">
        <LazyScene variant="crystal" colors={[c.colors[0], c.colors[1], "#ffffff"]} className="pointer-events-none absolute -right-24 top-1/2 h-[440px] w-[440px] -translate-y-1/2" />
        <div className="relative max-w-xl">
          <Link href="/collections" className="text-xs font-medium uppercase tracking-[0.18em] text-accent-1">
            ← Collections
          </Link>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] md:text-5xl">{c.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{c.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <AddAllButton slugs={items.map((s) => s.slug)} label={`Add all ${items.length} · ${formatPrice(items.length * PRICE_CENTS)}`} />
          </div>
        </div>
      </section>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((s) => (
          <SkillCard key={s.slug} skill={toSummary(s)} />
        ))}
      </div>
    </div>
  );
}
