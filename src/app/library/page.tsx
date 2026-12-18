import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { getAllSkills } from "@/lib/catalog";
import { SkillArt } from "@/components/skill-art";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { LibrarySearch } from "./library-search";
import { getSubscription, isEntitled } from "@/lib/subscriptions";
import { ExportMenu } from "@/components/skills/export-menu";
import { T } from "@/i18n/locale";

export const metadata: Metadata = { title: "My library", robots: { index: false } };

export default function LibraryPage() {
  return (
    <div className="container-page max-w-6xl pb-20">
      <header className="pb-8 pt-12 md:pt-16">
        <span className="eyebrow">
          <T k="library.eyebrow" />
        </span>
        <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          <T k="library.title" />
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
          <T k="library.lead" />
        </p>
      </header>
      <Suspense fallback={<div className="skeleton h-72 w-full rounded-3xl" />}>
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
      <div className="card-soft flex flex-col items-center px-6 py-24 text-center" data-testid="library-empty">
        <h2 className="text-[22px] font-semibold tracking-[-0.03em]">
          <T k="library.emptyTitle" />
        </h2>
        <p className="mt-2 text-[14.5px] text-muted">
          <T k="library.emptyBody" />
        </p>
        <ButtonLink href="/" className="mt-7">
          <T k="cart.browse" />
        </ButtonLink>
      </div>
    );

  return (
    <>
      {allAccess && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-fg px-6 py-5 text-white" data-testid="all-access-banner">
          <div>
            <div className="text-[15px] font-semibold">
              <T k="library.allAccessActive" />
            </div>
            <div className="mt-0.5 text-[13px] text-white/65">
              {sub?.currentPeriodEnd ? (
                <T k={sub.cancelAtPeriodEnd ? "library.everyEnds" : "library.everyRenews"} vars={{ date: formatDate(sub.currentPeriodEnd) }} />
              ) : (
                <T k="library.every" />
              )}
            </div>
          </div>
          <Link href="/account#subscription" className="rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-medium transition-colors hover:bg-white/20">
            <T k="library.manage" />
          </Link>
        </div>
      )}
      <LibrarySearch count={rows.length}>
        <ul className="card-soft divide-y divide-border overflow-hidden" data-testid="library-list">
          {rows.map(({ skill, at, kind }) => (
            <li key={skill!.slug} data-title={skill!.title.toLowerCase()} className="library-row flex flex-wrap items-center gap-4 px-4 py-4 md:px-5">
              <span className="w-16 shrink-0 overflow-hidden rounded-xl border border-border">
                <SkillArt slug={skill!.slug} category={skill!.category} tools={skill!.tools} title={skill!.title} size="thumb" />
              </span>
              <div className="min-w-0 flex-1">
                <Link href={`/skills/${skill!.slug}`} className="text-[15px] font-medium tracking-[-0.01em] hover:underline hover:underline-offset-4">
                  {skill!.title}
                </Link>
                <div className="mt-0.5 text-[12.5px] text-muted">
                  <T k={`cat.${skill!.category}`} /> ·{" "}
                  {kind === "authored" ? <T k="library.yours" /> : kind === "included" ? <T k="library.included" /> : <T k="library.purchased" vars={{ date: formatDate(at) }} />}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/skills/${skill!.slug}#reviews`} className={buttonClass("ghost", "sm")}>
                  <T k="library.review" />
                </Link>
                <ExportMenu slug={skill!.slug} />
                <a href={`/api/v1/skills/${skill!.slug}/download?format=md`} className={buttonClass("secondary", "sm")} download>
                  SKILL.md
                </a>
                <a href={`/api/v1/skills/${skill!.slug}/download`} className={buttonClass("primary", "sm")} download data-testid="library-download">
                  <T k="checkout.download" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </LibrarySearch>
    </>
  );
}
