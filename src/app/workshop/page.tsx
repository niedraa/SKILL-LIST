import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { desc, eq, inArray, sql } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CREATOR_SHARE, PRICE_CENTS, PRICE_LABEL, formatPrice } from "@/lib/config";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Workshop — build & sell Claude Skills",
  description: `Write, lint, preview and publish Claude Skills. Keep ${Math.round(CREATOR_SHARE * 100)}% of every ${PRICE_LABEL} sale.`,
  alternates: { canonical: "/workshop" },
};

export default function WorkshopPage() {
  return (
    <div className="container-page">
      <PageHeader
        eyebrow="The Workshop"
        title={
          <>
            Build skills.
            <br />
            <span className="text-muted">Get paid.</span>
          </>
        }
        description={`A complete studio to craft Claude Skills: templates, live SKILL.md preview, a quality linter and one-click submission. Earn ${Math.round(CREATOR_SHARE * 100)}% of every sale.`}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/workshop/new" size="lg">
            New skill
          </ButtonLink>
          <ButtonLink href="/workshop/new#import" size="lg" variant="secondary">
            Import a SKILL.md
          </ButtonLink>
        </div>
      </PageHeader>

      <Suspense fallback={<div className="skeleton h-48 w-full" />}>
        <MySkills />
      </Suspense>

      <section className="reveal mt-20">
        <h2 className="border-b border-fg pb-3 text-lg font-medium tracking-[-0.02em]">From idea to income</h2>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Write", d: "Start from a proven template or import your SKILL.md. Attach scripts, templates and references." },
            { t: "Lint & preview", d: "Live quality score, best-practice checks, secret-leak detection and a listing preview." },
            { t: "Submit", d: "Reviewers test your skill on real tasks and reply within 48 hours." },
            { t: "Earn", d: `Every sale pays you ${formatPrice(Math.round(PRICE_CENTS * CREATOR_SHARE))} (${Math.round(CREATOR_SHARE * 100)}%). Monthly payouts.` },
          ].map((s, i) => (
            <li key={s.t} className="lift reveal border border-border bg-bg-elev p-5" style={{ "--i": i } as React.CSSProperties}>
              <div className="font-display text-3xl text-muted">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 text-lg font-medium tracking-tight">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="reveal mt-16 grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="meta text-fg">Review guidelines</h3>
          <ul className="mt-4 divide-y divide-border border-y border-border text-[15px]">
            {[
              "Solves a real, specific task better than a plain prompt",
              "Description says what it does and when to use it",
              "Clear workflow, output format and quality checklist",
              "Scripts run as documented — no calls to unknown hosts",
              "No secrets, no malware, no material you don’t own",
              "Honest claims: no fake stats, no guaranteed results",
            ].map((r) => (
              <li key={r} className="py-2.5">
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="meta text-fg">What sells</h3>
          <ul className="mt-4 divide-y divide-border border-y border-border text-[15px]">
            {[
              "Narrow, outcome-driven skills — “Shopify product page audit”, not “Marketing”",
              "Bundled scripts that do real work on files",
              "Templates buyers reuse every week",
              "Three or more example prompts and concrete outcomes",
              "Expert thresholds and decision rules, not generic tips",
            ].map((r) => (
              <li key={r} className="py-2.5">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

const statusTone = { draft: "neutral", pending: "warning", approved: "success", rejected: "danger" } as const;
const statusLabel = { draft: "Draft", pending: "In review", approved: "Live", rejected: "Changes requested" } as const;

async function MySkills() {
  const user = await getCurrentUser();
  if (!user)
    return (
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <p className="text-sm text-muted">Sign in to create skills, track reviews and see your earnings.</p>
        <ButtonLink href="/sign-in?next=/workshop" variant="secondary">
          Sign in
        </ButtonLink>
      </div>
    );
  const db = await getDb();
  const rows = await db.select().from(schema.workshopSkill).where(eq(schema.workshopSkill.authorId, user.id)).orderBy(desc(schema.workshopSkill.updatedAt));
  const slugs = rows.map((r) => r.slug);
  const sales = slugs.length
    ? await db
        .select({ slug: schema.purchase.skillSlug, n: sql<number>`count(*)::int`, cents: sql<number>`coalesce(sum(${schema.purchase.priceCents}),0)::int` })
        .from(schema.purchase)
        .where(inArray(schema.purchase.skillSlug, slugs))
        .groupBy(schema.purchase.skillSlug)
    : [];
  const salesBy = new Map(sales.map((s) => [s.slug, s]));
  const totalSales = sales.reduce((a, s) => a + Number(s.n), 0);
  const earnings = Math.round(sales.reduce((a, s) => a + Number(s.cents), 0) * CREATOR_SHARE);

  return (
    <section className="mt-10" data-testid="my-skills">
      <div className="grid grid-cols-3 border-y border-fg">
        {[
          { k: "Skills", v: rows.length },
          { k: "Sales", v: totalSales },
          { k: "Earnings", v: formatPrice(earnings) },
        ].map((s) => (
          <div key={s.k} className="border-r border-border py-5 pr-4 last:border-0 [&:not(:first-child)]:pl-5">
            <div className="meta">{s.k}</div>
            <div className="mt-2 font-mono text-3xl tracking-tight">{s.v}</div>
          </div>
        ))}
      </div>
      {rows.length > 0 ? (
        <ul className="divide-y divide-border border-b border-border">
          {rows.map((r) => (
            <li key={r.id} className="flex flex-wrap items-baseline gap-4 py-4">
              <div className="min-w-0 flex-1">
                <Link href={`/workshop/${r.id}`} className="text-lg tracking-tight hover:underline hover:underline-offset-4">
                  {r.title}
                </Link>
                <div className="meta mt-0.5">
                  /{r.slug} · updated {formatDate(r.updatedAt)}
                </div>
              </div>
              <span className="text-sm text-muted">{salesBy.get(r.slug)?.n ?? 0} sales</span>
              <Badge tone={statusTone[r.status]}>{statusLabel[r.status]}</Badge>
              <ButtonLink href={r.status === "approved" ? `/skills/${r.slug}` : `/workshop/${r.id}`} variant="secondary" size="sm">
                {r.status === "approved" ? "View listing" : "Edit"}
              </ButtonLink>
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-b border-border py-10">
          <p className="text-sm text-muted">You haven’t created a skill yet.</p>
          <ButtonLink href="/workshop/new" className="mt-4">
            Create your first skill →
          </ButtonLink>
        </div>
      )}
    </section>
  );
}
