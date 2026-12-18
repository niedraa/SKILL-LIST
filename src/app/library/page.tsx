import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { catNo } from "@/lib/format";
import { SkillArt } from "@/components/skill-art";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { categoryBySlug } from "@/content/categories";
import { formatDate } from "@/lib/utils";
import { LibrarySearch } from "./library-search";
import { getSubscription, isEntitled } from "@/lib/subscriptions";
import { ExportMenu } from "@/components/skills/export-menu";

export const metadata: Metadata = { title: "My library", robots: { index: false } };

export default function LibraryPage() {
  return (
    <div className="container-page">
      <PageHeader eyebrow="Library" title="Your skills" description="Everything you own, ready to download. Re-download any time, forever." />
      <Suspense fallback={<div className="skeleton h-72 w-full" />}>
        <LibraryContent />
      </Suspense>
    </div>
  );
}

async function LibraryContent() {
  const user = await requireUser();
  const db = await getDb();
  const purchases = await db.select().from(schema.purchase).where(eq(schema.purchase.userId, user.id)).orderBy(desc(schema.purchase.createdAt));
  const authored = await db
    .select({ slug: schema.workshopSkill.slug, createdAt: schema.workshopSkill.createdAt })
    .from(schema.workshopSkill)
    .where(eq(schema.workshopSkill.authorId, user.id));
  const all = await getAllSkills();
  const map = new Map(all.map((s) => [s.slug, s]));
  const sub = await getSubscription(user.id);
  const allAccess = isEntitled(sub);
  const mine = new Set([...purchases.map((p) => p.skillSlug), ...authored.map((a) => a.slug)]);
  const rows = [
    ...purchases.map((p) => ({ slug: p.skillSlug, at: p.createdAt, kind: "purchased" as const })),
    ...authored.filter((a) => map.has(a.slug) && !purchases.some((p) => p.skillSlug === a.slug)).map((a) => ({ slug: a.slug, at: a.createdAt, kind: "authored" as const })),
    ...(allAccess ? all.filter((s) => s.source === "official" && !mine.has(s.slug)).map((s) => ({ slug: s.slug, at: sub!.createdAt, kind: "included" as const })) : []),
  ]
    .map((r) => ({ ...r, skill: map.get(r.slug) }))
    .filter((r) => r.skill);

  if (!rows.length)
    return (
      <div className="border border-border px-6 py-24 text-center" data-testid="library-empty">
        <h2 className="text-xl tracking-[-0.025em]">Your library is empty.</h2>
        <p className="mt-2 text-sm text-muted">Skills you buy appear here instantly.</p>
        <ButtonLink href="/" className="mt-7">
          Browse the catalog →
        </ButtonLink>
      </div>
    );

  return (
    <>
    {allAccess && (
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-4 text-white" data-testid="all-access-banner">
        <div>
          <div className="text-[15px] font-semibold">All-access is active</div>
          <div className="text-[13px] text-white/80">Every official skill is in your library{sub?.currentPeriodEnd ? ` · ${sub.cancelAtPeriodEnd ? "ends" : "renews"} ${formatDate(sub.currentPeriodEnd)}` : ""}.</div>
        </div>
        <Link href="/account#subscription" className="rounded-xl bg-white/15 px-3 py-1.5 text-[13px] font-medium hover:bg-white/25">
          Manage
        </Link>
      </div>
    )}
    <LibrarySearch count={rows.length}>
      <ul className="divide-y divide-border border-y border-fg" data-testid="library-list">
        {rows.map(({ skill, at, kind }) => (
          <li key={skill!.slug} data-title={skill!.title.toLowerCase()} className="library-row flex flex-wrap items-baseline gap-4 py-4">
            <span className="w-16 shrink-0 self-center border border-border"><SkillArt slug={skill!.slug} category={skill!.category} tools={skill!.tools} title={skill!.title} size="thumb" /></span>
              <span className="w-12 shrink-0 font-mono text-[10.5px] text-muted">{catNo(skill!.no)}</span>
            <div className="min-w-0 flex-1">
              <Link href={`/skills/${skill!.slug}`} className="text-[15px] font-medium tracking-tight hover:underline hover:underline-offset-4">
                {skill!.title}
              </Link>
              <div className="meta mt-0.5">
                {categoryBySlug[skill!.category].name} · {kind === "authored" ? "Your creation" : kind === "included" ? "Included in All-access" : `Purchased ${formatDate(at)}`}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={`/skills/${skill!.slug}#reviews`} className={buttonClass("ghost", "sm")}>
                Review
              </Link>
              <ExportMenu slug={skill!.slug} />
              <a href={`/api/v1/skills/${skill!.slug}/download?format=md`} className={buttonClass("secondary", "sm")} download>
                SKILL.md
              </a>
              <a href={`/api/v1/skills/${skill!.slug}/download`} className={buttonClass("primary", "sm")} download data-testid="library-download">
                Download .zip
              </a>
            </div>
          </li>
        ))}
      </ul>
    </LibrarySearch>
    </>
  );
}
