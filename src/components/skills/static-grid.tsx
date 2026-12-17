import Link from "next/link";
import type { SkillSummary } from "@/lib/skill-types";
import { PRICE_LABEL } from "@/lib/config";
import { figNo } from "@/lib/format";
import { SkillArt } from "@/components/skill-art";

/** Server-rendered, JS-free grid used as the SEO/static fallback of the interactive catalogue. */
export function StaticGrid({ skills }: { skills: SkillSummary[] }) {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[14rem_1fr]">
      <div className="hidden lg:block" />
      <div>
        <div className="h-[5.6rem] border-b border-border" />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {skills.slice(0, 24).map((s) => (
            <li key={s.slug} className="border border-border bg-bg-elev">
              <SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} proof={s.proof} />
              <div className="p-3.5">
                <div className="meta flex justify-between">
                  <span>{figNo(s.no)}</span>
                  <span className="text-fg">{PRICE_LABEL}</span>
                </div>
                <h3 className="mt-2 text-[14.5px] font-medium">
                  <Link href={`/skills/${s.slug}`}>{s.title}</Link>
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[12.5px] text-muted">{s.tagline}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
