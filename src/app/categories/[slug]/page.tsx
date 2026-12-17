import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { categories, categoryBySlug } from "@/content/categories";
import type { CategorySlug } from "@/content/types";
import { getAllSkills, getAllTools } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";
import { Marketplace } from "@/components/skills/marketplace";
import { StaticGrid } from "@/components/skills/static-grid";
import { PageHeader } from "@/components/page-header";
import { PRICE_LABEL, site } from "@/lib/config";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBySlug[slug as CategorySlug];
  if (!c) return {};
  return { title: `${c.name} Claude Skills`, description: `${c.description} Every skill ${PRICE_LABEL}.`, alternates: { canonical: `/categories/${c.slug}` } };
}

export default async function CategoryPage({ params }: PageProps<"/categories/[slug]">) {
  const { slug } = await params;
  const c = categoryBySlug[slug as CategorySlug];
  if (!c) notFound();
  const all = await getAllSkills();
  const skills = all.filter((s) => s.category === c.slug).map(toSummary);
  const tools = getAllTools(skills);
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
      <PageHeader
        eyebrow={
          <>
            <Link href="/categories" className="hover:text-fg">
              Index
            </Link>{" "}
            / {String(categories.indexOf(c) + 1).padStart(2, "0")}
          </>
        }
        title={c.name}
        description={c.description}
      />
      <nav className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto border-b border-border px-4 py-2.5 text-[12.5px] md:mx-0 md:px-0" aria-label="Other categories">
        {categories.map((o) => (
          <Link key={o.slug} href={`/categories/${o.slug}`} className={cn("shrink-0", o.slug === c.slug ? "text-fg underline underline-offset-[6px]" : "text-muted hover:text-fg")}>
            {o.name}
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

/** ISR: picks up newly approved Workshop skills within a minute. */
export const revalidate = 60;
