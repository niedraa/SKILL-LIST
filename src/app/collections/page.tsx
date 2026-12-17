import type { Metadata } from "next";
import Link from "next/link";
import { collections, resolveCollection } from "@/content/collections";
import { getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { CategoryIcon } from "@/components/category-icon";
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
      <PageHeader eyebrow="Collections" title="Curated kits for every mission" description="Hand-picked skills that work together. Add a whole kit to your cart in one click." />
      <div className="grid gap-4 md:grid-cols-2">
        {collections.map((c) => {
          const items = resolveCollection(c, skills);
          return (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition duration-300 hover:-translate-y-0.5 hover:border-border-strong">
              <div className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-45" style={{ background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})` }} aria-hidden />
              <div className="relative">
                <div className="flex -space-x-2">
                  {[...new Set(items.map((s) => s.category))].slice(0, 4).map((cat) => (
                    <CategoryIcon key={cat} slug={cat} boxed className="size-9 ring-4 ring-bg" />
                  ))}
                </div>
                <h2 className="mt-6 text-2xl font-semibold tracking-tight">{c.title}</h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{c.description}</p>
                <div className="mt-6 flex items-center gap-3 text-sm">
                  <span className="font-medium">{items.length} skills</span>
                  <span className="text-muted">·</span>
                  <span className="text-muted">{formatPrice(items.length * PRICE_CENTS)}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
