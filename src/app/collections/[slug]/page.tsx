import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { collections, resolveCollection } from "@/content/collections";
import { getAllSkills } from "@/lib/catalog";
import { toSummary } from "@/lib/skill-types";
import { SkillCard, SkillGrid } from "@/components/skills/skill-card";
import { AddAllButton } from "@/components/skills/add-all-button";
import { PageHeader } from "@/components/page-header";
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
      <PageHeader
        eyebrow={
          <Link href="/collections" className="hover:text-fg">
            Collections
          </Link>
        }
        title={c.title}
        description={c.description}
      >
        <AddAllButton slugs={items.map((s) => s.slug)} label={`Add all ${items.length} — ${formatPrice(items.length * PRICE_CENTS)}`} />
      </PageHeader>
      <SkillGrid className="mt-6">
        {items.map((s) => (
          <SkillCard key={s.slug} skill={toSummary(s)} />
        ))}
      </SkillGrid>
    </div>
  );
}

/** ISR: picks up newly approved Workshop skills within a minute. */
export const revalidate = 60;
