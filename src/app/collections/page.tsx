import type { Metadata } from "next";
import Link from "next/link";
import { collections, resolveCollection } from "@/content/collections";
import { getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { SkillCover } from "@/components/skill-cover";
import { formatPrice, PRICE_CENTS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Collections — curated Claude Skill kits",
  description: "Hand-picked bundles of Claude Skills for founders, marketers, 3D artists, authors, engineers and more.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const skills = await getAllSkills();
  return (
    <div className="container-page">
      <PageHeader eyebrow="Collections" title={<>Kits that work together. <span className="text-muted">One mission each.</span></>} description="Hand-picked skills that chain into a complete workflow. Add a whole kit to your cart in one click." />
      <div className="mt-6 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
        {collections.map((c, i) => {
          const items = resolveCollection(c, skills);
          return (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="group flex flex-col bg-bg-elev">
              <div className="grid grid-cols-2 gap-px border-b border-border bg-border">
                {items.slice(0, 4).map((s) => (
                  <SkillCover key={s.slug} slug={s.slug} category={s.category} />
                ))}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="meta flex justify-between">
                  <span>Kit {String(i + 1).padStart(2, "0")}</span>
                  <span className="text-fg">
                    {items.length} skills · {formatPrice(items.length * PRICE_CENTS)}
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-medium tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">{c.title}</h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{c.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** ISR: picks up newly approved Workshop skills within a minute. */
export const revalidate = 60;
