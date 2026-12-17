import { getOfficialSkills } from "@/lib/catalog";
import { SkillArt } from "@/components/skill-art";
import { getProofSummary } from "@/lib/proof";

const official = getOfficialSkills();
const plates = [0, 23, 47, 61, 95, 112, 131, 168].map((i) => official[i % official.length]);

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100dvh-3rem)] gap-12 py-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
      <div className="hidden flex-col lg:flex">
        <div className="grid grid-cols-4 gap-px border border-border bg-border">
          {plates.map((s) => (
            <SkillArt key={s.slug} slug={s.slug} category={s.category} tools={s.tools} title={s.title} proof={getProofSummary(s.slug)} />
          ))}
        </div>
        <p className="mt-6 max-w-lg text-[clamp(1.4rem,2vw,1.9rem)] font-medium leading-[1.1] tracking-[-0.035em]">
          A skill is the difference between asking Claude and briefing a specialist.
        </p>
        <p className="meta mt-3">SkillList — Catalogue Vol. 01</p>
      </div>
      <div className="w-full max-w-sm lg:pt-2">{children}</div>
    </div>
  );
}
