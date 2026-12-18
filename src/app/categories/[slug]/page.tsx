import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories, categoryBySlug } from "@/content/categories";
import type { CategorySlug } from "@/content/types";
import { getAllTools, getOfficialSkills, summarize } from "@/lib/catalog";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { PRICE_LABEL, site } from "@/lib/config";
import { cn } from "@/lib/utils";
import { T } from "@/i18n/locale";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBySlug[slug as CategorySlug];
  if (!c) return {};
  return { title: `${c.name} Claude Skills`, description: `${c.description} Every skill from ${PRICE_LABEL}.`, alternates: { canonical: `/categories/${c.slug}` } };
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const c = categoryBySlug[slug as CategorySlug];
  if (!c) notFound();
  const all = getOfficialSkills();
  const skills = all.filter((s) => s.category === c.slug).map(summarize);
  const tools = getAllTools(skills);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${c.name} Claude Skills`,
    url: `${site.url}/categories/${c.slug}`,
    mainEntity: { "@type": "ItemList", itemListElement: skills.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/skills/${s.slug}`, name: s.title })) },
  };
  return (
    <div className="container-page pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="pb-6 pt-12 md:pt-16">
        <nav className="eyebrow flex items-center gap-2" aria-label="Breadcrumb">
          <Link href="/categories" className="transition-colors hover:text-fg">
            <T k="categories.eyebrow" />
          </Link>
          <span aria-hidden>/</span>
          <span>{String(categories.indexOf(c) + 1).padStart(2, "0")}</span>
        </nav>
        <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          <T k={`cat.${c.slug}`} />
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-muted">{c.description}</p>
      </header>
      <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-2 text-[13px] md:mx-0 md:px-0" aria-label="Other categories">
        {categories.map((o) => (
          <Link
            key={o.slug}
            href={`/categories/${o.slug}`}
            aria-current={o.slug === c.slug ? "page" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 font-medium transition-colors",
              o.slug === c.slug ? "border-fg bg-fg text-bg" : "border-border bg-bg-elev text-fg-soft hover:border-fg/30 hover:text-fg",
            )}
          >
            <T k={`cat.${o.slug}`} />
          </Link>
        ))}
      </nav>
      <div className="mt-6">
        <Suspense fallback={<StaticGrid skills={skills} />}>
          <Marketplace skills={skills} tools={tools} lockedCategory={c.slug} />
        </Suspense>
      </div>
    </div>
  );
}
