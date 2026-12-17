import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { categoryCounts, getAllSkills } from "@/lib/catalog";
import { CategoryIcon } from "@/components/category-icon";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse Claude Skills by craft: SEO, AEO & GEO, marketing, social media, Blender, Figma, books, code, data, AI agents, video and more.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const skills = await getAllSkills();
  const counts = categoryCounts(skills);
  return (
    <div className="container-page">
      <PageHeader eyebrow="Categories" title={`${categories.length} crafts. One workshop.`} description="Every category is curated by specialists and tested against real-world tasks." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const top = skills.filter((s) => s.category === c.slug).slice(0, 3);
          return (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-0.5 hover:border-border-strong">
              <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-40" style={{ background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})` }} aria-hidden />
              <div className="flex items-start justify-between">
                <CategoryIcon slug={c.slug} boxed className="size-12 rounded-2xl" />
                <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">{counts[c.slug]} skills</span>
              </div>
              <h2 className="mt-6 text-xl font-semibold tracking-tight">{c.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
              <ul className="mt-5 space-y-1.5 border-t border-border pt-4">
                {top.map((s) => (
                  <li key={s.slug} className="truncate text-sm text-fg-soft">
                    · {s.title}
                  </li>
                ))}
              </ul>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
