import type { Metadata } from "next";
import Link from "next/link";
import { collections, resolveCollection } from "@/content/collections";
import { getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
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
      <PageHeader eyebrow="Collections" title="Kits that work together." description="Hand-picked skills for one mission. Add a whole kit to your cart in one click." />
      <div className="grid gap-px border border-border bg-border md:grid-cols-2">
        {collections.map((c, i) => {
          const items = resolveCollection(c, skills);
          return (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="group flex min-h-64 flex-col bg-bg p-6 transition-colors hover:bg-fg hover:text-bg md:p-8">
              <div className="meta flex justify-between group-hover:text-bg/60">
                <span>Kit {String(i + 1).padStart(2, "0")}</span>
                <span>
                  {items.length} skills · {formatPrice(items.length * PRICE_CENTS)}
                </span>
              </div>
              <h2 className="mt-8 text-3xl font-medium tracking-[-0.035em]">{c.title}</h2>
              <p className="mt-3 max-w-md text-sm text-muted group-hover:text-bg/70">{c.description}</p>
              <p className="mt-auto pt-6 font-mono text-[11px] text-muted group-hover:text-bg/60">{items.slice(0, 4).map((s) => s.title).join(" · ")}…</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
