import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { Download, FileText, Library, Star } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { CategoryIcon } from "@/components/category-icon";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { categoryBySlug } from "@/content/categories";
import { formatDate } from "@/lib/utils";
import { LibrarySearch } from "./library-search";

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
  const rows = [
    ...purchases.map((p) => ({ slug: p.skillSlug, at: p.createdAt, kind: "purchased" as const })),
    ...authored.filter((a) => map.has(a.slug) && !purchases.some((p) => p.skillSlug === a.slug)).map((a) => ({ slug: a.slug, at: a.createdAt, kind: "authored" as const })),
  ]
    .map((r) => ({ ...r, skill: map.get(r.slug) }))
    .filter((r) => r.skill);

  if (!rows.length)
    return (
      <div className="surface grid place-items-center px-6 py-24 text-center" data-testid="library-empty">
        <Library className="size-10 text-muted" />
        <h2 className="mt-5 text-xl font-semibold">Your library is empty</h2>
        <p className="mt-2 text-sm text-muted">Skills you buy appear here instantly.</p>
        <ButtonLink href="/skills" className="mt-7">
          Explore the marketplace
        </ButtonLink>
      </div>
    );

  return (
    <LibrarySearch count={rows.length}>
      <ul className="grid gap-3" data-testid="library-list">
        {rows.map(({ skill, at, kind }) => (
          <li key={skill!.slug} data-title={skill!.title.toLowerCase()} className="library-row flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-5">
            <CategoryIcon slug={skill!.category} boxed />
            <div className="min-w-0 flex-1">
              <Link href={`/skills/${skill!.slug}`} className="font-medium hover:underline">
                {skill!.title}
              </Link>
              <div className="text-xs text-muted">
                {categoryBySlug[skill!.category].name} · {kind === "authored" ? "Your creation" : `Purchased ${formatDate(at)}`}
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/skills/${skill!.slug}#reviews`} className={buttonClass("ghost", "sm")}>
                <Star /> Review
              </Link>
              <a href={`/api/v1/skills/${skill!.slug}/download?format=md`} className={buttonClass("secondary", "sm")} download>
                <FileText /> SKILL.md
              </a>
              <a href={`/api/v1/skills/${skill!.slug}/download`} className={buttonClass("primary", "sm")} download data-testid="library-download">
                <Download /> .zip
              </a>
            </div>
          </li>
        ))}
      </ul>
    </LibrarySearch>
  );
}
