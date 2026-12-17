import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { categoryCounts, getOfficialSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { SkillArt } from "@/components/skill-art";
import { categoryCode } from "@/lib/format";

export const metadata: Metadata = {
  title: "Index — all crafts",
  description: "Browse Claude Skills by craft: SEO, AEO & GEO, marketing, social media, Blender, Figma, books, code, data, AI agents, video and more.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const skills = getOfficialSkills();
  const counts = categoryCounts(skills);
  return (
    <div className="container-page">
      <PageHeader eyebrow="Index" title={<>18 crafts, one catalogue. <span className="text-muted">Pick a discipline.</span></>} description="Each craft has its own plate family — rings for search, wireframes for 3D, rules of text for writing. Every skill is written by a specialist and tested on real tasks." />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.filter((c) => (counts[c.slug] ?? 0) > 0).map((c, i) => {
          const list = skills.filter((s) => s.category === c.slug);
          const lead = list.find((s) => s.featured) ?? list[0];
          return (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="group lift reveal flex flex-col border border-border bg-bg-elev" style={{ ["--i" as string]: i % 3 }}>
              <div className="relative overflow-hidden border-b border-border">
                {lead && <SkillArt slug={lead.slug} category={c.slug} className="transition-transform duration-500 group-hover:scale-[1.03]" tools={lead.tools} title={lead.title} />}
                <span className="absolute left-2 top-2 bg-bg-elev px-1.5 py-0.5 text-[12px] font-medium">{categoryCode[c.slug]}</span>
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
