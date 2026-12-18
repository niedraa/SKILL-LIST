import type { Metadata } from "next";
import Link from "next/link";
import { collections, resolveCollection } from "@/content/collections";
import { getOfficialSkills } from "@/lib/catalog";
import { SkillArt } from "@/components/skill-art";
import { getProofSummary } from "@/lib/proof";
import { Price, T } from "@/i18n/locale";

export const metadata: Metadata = {
  title: "Collections — curated Claude Skill kits",
  description: "Hand-picked bundles of Claude Skills for founders, marketers, 3D artists, authors, engineers and more.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const skills = getOfficialSkills();
  return (
    <div className="container-page pb-20">
      <header className="mx-auto flex max-w-3xl flex-col items-center pb-12 pt-14 text-center md:pt-20">
        <span className="eyebrow">
          <T k="collections.eyebrow" />
        </span>
        <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          <T k="collections.titleA" />{" "}
          <span className="text-muted">
            <T k="collections.titleB" />
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted">
          <T k="collections.lead" />
        </p>
      </header>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {collections.map((c, i) => {
          const items = resolveCollection(c, skills);
          return (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="card-soft group lift flex flex-col overflow-hidden">
              <div className="grid grid-cols-2 gap-px border-b border-border bg-border">
                {items.slice(0, 4).map((s) => (
                  <SkillArt key={s.slug} slug={s.slug} category={s.category} tools={s.tools} title={s.title} proof={getProofSummary(s.slug)} />
                ))}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3 text-[12.5px]">
                  <span className="eyebrow">
                    <T k="collections.kit" vars={{ no: String(i + 1).padStart(2, "0") }} />
                  </span>
                  <span className="rounded-full bg-bg-sunken px-2.5 py-0.5 font-medium text-fg-soft">
                    <T k="collections.count" vars={{ n: items.length }} /> · <Price kind="skill" qty={items.length} />
                  </span>
                </div>
                <h2 className="mt-3 text-[18px] font-semibold tracking-[-0.02em]">{c.title}</h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{c.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
