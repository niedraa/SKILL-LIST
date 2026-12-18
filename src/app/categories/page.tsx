import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { categoryCounts, getOfficialSkills } from "@/lib/catalog";
import { SkillArt } from "@/components/skill-art";
import { T } from "@/i18n/locale";

export const metadata: Metadata = {
  title: "Index — all crafts",
  description: "Browse Claude Skills by craft: SEO, AEO & GEO, marketing, social media, Blender, Figma, books, code, data, AI agents, video and more.",
  alternates: { canonical: "/categories" },
};

export default async function CategoriesPage() {
  const skills = getOfficialSkills();
  const counts = categoryCounts(skills);
  const live = categories.filter((c) => (counts[c.slug] ?? 0) > 0);
  return (
    <div className="container-page pb-20">
      <header className="mx-auto flex max-w-3xl flex-col items-center pb-12 pt-14 text-center md:pt-20">
        <span className="eyebrow">
          <T k="categories.eyebrow" />
        </span>
        <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          <T k="categories.titleA" vars={{ n: live.length }} /> <span className="text-muted">
            <T k="categories.titleB" />
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">
          <T k="categories.lead" />
        </p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {live.map((c) => {
          const list = skills.filter((s) => s.category === c.slug);
          const lead = list.find((s) => s.featured) ?? list[0];
          return (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="card-soft group lift flex flex-col overflow-hidden">
              <div className="relative overflow-hidden border-b border-border">
                {lead && <SkillArt slug={lead.slug} category={c.slug} className="transition-transform duration-500 group-hover:scale-[1.03]" tools={lead.tools} title={lead.title} />}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-[18px] font-semibold tracking-[-0.02em]">
                    <T k={`cat.${c.slug}`} />
                  </h2>
                  <span className="shrink-0 rounded-full bg-bg-sunken px-2.5 py-0.5 text-[12px] font-medium text-fg-soft">
                    <T k="categories.count" vars={{ n: counts[c.slug] ?? 0 }} />
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                  <T k={`cat.${c.slug}_short`} />
                </p>
                <p className="mt-auto truncate pt-4 text-[12px] text-muted">{list.slice(0, 3).map((s) => s.title).join(" · ")}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
