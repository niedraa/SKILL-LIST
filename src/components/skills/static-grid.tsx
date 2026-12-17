import Link from "next/link";
import type { SkillSummary } from "@/lib/skill-types";
import { categoryBySlug } from "@/content/categories";
import { PRICE_LABEL } from "@/lib/config";
import { catNo } from "@/lib/format";

/** Server-rendered, JS-free grid used as the SEO/static fallback of the interactive catalog. */
export function StaticGrid({ skills }: { skills: SkillSummary[] }) {
  return (
    <div>
      <div className="h-14 border-b border-fg md:h-16" />
      <ul className="mt-[7rem] grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {skills.slice(0, 24).map((s) => (
          <li key={s.slug} className="flex min-h-[17rem] flex-col bg-bg p-5">
            <div className="meta flex justify-between">
              <span>{catNo(s.no)}</span>
              <span>{categoryBySlug[s.category].name}</span>
            </div>
            <h3 className="mt-8 text-[22px] font-medium leading-[1.08] tracking-[-0.025em]">
              <Link href={`/skills/${s.slug}`}>{s.title}</Link>
            </h3>
            <p className="mt-3 line-clamp-2 text-[13px] text-muted">{s.tagline}</p>
            <div className="mt-auto border-t border-border pt-3 font-mono text-xs">{PRICE_LABEL}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
