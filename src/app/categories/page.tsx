import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { categoryCounts, getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { SkillCover } from "@/components/skill-cover";
import { categoryCode } from "@/lib/format";

export const metadata: Metadata = {
  title: "Index — all crafts",
  description: "Browse Claude Skills by craft: SEO, AEO & GEO, marketing, social media, Blender, Figma, books, code, data, AI agents, video and more.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const skills = await getAllSkills();
  const counts = categoryCounts(skills);
  return (
    <div className="container-page">
      <PageHeader eyebrow="Index" title={<>18 crafts, one catalogue. <span className="text-muted">Pick a discipline.</span></>} description="Each craft has its own plate family — rings for search, wireframes for 3D, rules of text for writing. Every skill is written by a specialist and tested on real tasks." />
      <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => {
          const list = skills.filter((s) => s.category === c.slug);
          const lead = list.find((s) => s.featured) ?? list[0];
          return (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="group flex flex-col bg-bg-elev">
              <div className="relative overflow-hidden border-b border-border">
                {lead && <SkillCover slug={lead.slug} category={c.slug} label={`${c.name} plate`} className="transition-transform duration-500 group-hover:scale-[1.03]" />}
                <span className="absolute left-2 top-2 bg-bg-elev px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]">{categoryCode[c.slug]}</span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="meta flex justify-between">
                  <span>§ {String(i + 1).padStart(2, "0")}</span>
                  <span className="text-fg">{counts[c.slug]} skills</span>
                </div>
                <h2 className="mt-2 text-lg font-medium tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">{c.name}</h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{c.description}</p>
                <p className="mt-auto truncate pt-3 font-mono text-[10px] text-muted">{list.slice(0, 3).map((s) => s.title).join(" · ")}</p>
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
