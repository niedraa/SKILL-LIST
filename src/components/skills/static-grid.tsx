import Link from "next/link";
import type { SkillSummary } from "@/lib/skill-types";
import { PRICE_LABEL } from "@/lib/config";
import { figNo } from "@/lib/format";
import { SkillCover } from "@/components/skill-cover";

/** Server-rendered, JS-free grid used as the SEO/static fallback of the interactive catalogue. */
export function StaticGrid({ skills }: { skills: SkillSummary[] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[13.5rem_1fr]">
      <div className="hidden lg:block" />
      <div>
        <div className="h-[5.6rem] border-b border-border" />
        <ul className="mt-5 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skills.slice(0, 24).map((s) => (
            <li key={s.slug} className="bg-bg-elev">
              <SkillCover slug={s.slug} category={s.category} />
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
