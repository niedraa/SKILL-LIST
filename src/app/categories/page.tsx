import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { categoryCounts, getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Index — all categories",
  description: "Browse Claude Skills by craft: SEO, AEO & GEO, marketing, social media, Blender, Figma, books, code, data, AI agents, video and more.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const skills = await getAllSkills();
  const counts = categoryCounts(skills);
  return (
    <div className="container-page">
      <PageHeader eyebrow="Index" title={`${categories.length} crafts.`} description="Every category is written by specialists and tested on real tasks." />
      <ol>
        {categories.map((c, i) => {
          const top = skills.filter((s) => s.category === c.slug).slice(0, 3);
          return (
            <li key={c.slug} className="border-b border-border">
              <Link href={`/categories/${c.slug}`} className="group grid items-baseline gap-2 py-6 transition-colors hover:bg-fg hover:text-bg md:grid-cols-[4rem_1.2fr_2fr_5rem] md:gap-6 md:px-3">
                <span className="font-mono text-xs text-muted group-hover:text-bg/60">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-3xl font-medium tracking-[-0.035em] md:text-4xl">{c.name}</span>
                <span className="text-sm text-muted group-hover:text-bg/70">
                  {c.description}
                  <span className="mt-2 block font-mono text-[11px]">{top.map((s) => s.title).join(" · ")}</span>
                </span>
                <span className="font-mono text-xs md:text-right">{counts[c.slug]} skills →</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
