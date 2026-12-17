import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories, categoryBySlug } from "@/content/categories";
import type { CategorySlug } from "@/content/types";
import { getAllSkills, getAllTools } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";
import { CategoryIcon } from "@/components/category-icon";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { LazyScene } from "@/components/three/lazy-scene";
import { PRICE_LABEL, site } from "@/lib/config";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBySlug[slug as CategorySlug];
  if (!c) return {};
  return {
    title: `${c.name} Claude Skills`,
    description: `${c.description} Every skill ${PRICE_LABEL}.`,
    alternates: { canonical: `/categories/${c.slug}` },
  };
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const c = categoryBySlug[slug as CategorySlug];
  if (!c) notFound();
  const all = await getAllSkills();
  const skills = all.filter((s) => s.category === c.slug).map(toSummary);
  const tools = getAllTools(skills);
  const others = categories.filter((x) => x.slug !== c.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${c.name} Claude Skills`,
    url: `${site.url}/categories/${c.slug}`,
    mainEntity: { "@type": "ItemList", itemListElement: skills.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/skills/${s.slug}`, name: s.title })) },
  };
  return (
    <div className="container-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="relative mt-8 overflow-hidden rounded-[2rem] border border-border bg-card px-7 py-12 md:px-12 md:py-16">
        <LazyScene variant="crystal" colors={[c.colors[0], c.colors[1], "#ffffff"]} className="pointer-events-none absolute -right-20 top-1/2 h-[460px] w-[460px] -translate-y-1/2 opacity-90" />
        <div className="relative max-w-xl">
          <CategoryIcon slug={c.slug} boxed className="size-12 rounded-2xl" />
          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.035em] md:text-6xl">{c.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{c.description}</p>
          <p className="mt-6 text-sm text-fg-soft">
            {skills.length} skills · {PRICE_LABEL} each
          </p>
        </div>
      </section>
      <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5">
        {others.map((o) => (
          <Link key={o.slug} href={`/categories/${o.slug}`} className="flex shrink-0 items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-fg-soft hover:border-border-strong hover:text-fg">
            <CategoryIcon slug={o.slug} className="size-3.5" /> {o.name}
          </Link>
        ))}
      </div>
      <div className="mt-10">
        <Suspense fallback={<StaticGrid skills={skills} />}>
          <Marketplace skills={skills} tools={tools} lockedCategory={c.slug} />
        </Suspense>
      </div>
    </div>
  );
}
