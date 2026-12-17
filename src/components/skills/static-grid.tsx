import Link from "next/link";
import type { SkillSummary } from "@/lib/skill-types";
import { CategoryIcon } from "@/components/category-icon";
import { PRICE_LABEL } from "@/lib/config";

/** Server-rendered, JS-free grid used as the SEO/static fallback of the interactive marketplace. */
export function StaticGrid({ skills }: { skills: SkillSummary[] }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
      <div className="hidden lg:block" />
      <div>
        <div className="skeleton mb-6 h-12 w-full rounded-full" />
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {skills.slice(0, 24).map((s) => (
            <li key={s.slug} className="rounded-2xl border border-border bg-card p-5">
              <CategoryIcon slug={s.category} boxed />
              <h3 className="mt-4 text-[15px] font-semibold">
                <Link href={`/skills/${s.slug}`}>{s.title}</Link>
              </h3>
              <p className="mt-1.5 line-clamp-2 text-sm text-muted">{s.tagline}</p>
              <div className="mt-5 border-t border-border pt-4 text-sm font-semibold">{PRICE_LABEL}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
