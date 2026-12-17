import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { desc, eq, inArray, sql } from "drizzle-orm";
import { ArrowRight, BadgeCheck, Coins, FileUp, Gauge, Hammer, PenLine, Plus, Send, ShieldCheck } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { PageHeader } from "@/components/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CategoryIcon } from "@/components/category-icon";
import { CREATOR_SHARE, PRICE_CENTS, PRICE_LABEL, formatPrice } from "@/lib/config";
import { formatDate } from "@/lib/utils";
import type { CategorySlug } from "@/content/types";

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
            Build skills. <span className="text-gradient">Get paid.</span>
          </>
        }
        description={`A complete studio to craft Claude Skills: templates, live SKILL.md preview, a quality linter and one-click submission. Earn ${Math.round(CREATOR_SHARE * 100)}% of every sale.`}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/workshop/new" size="lg" variant="gradient">
            <Plus /> New skill
          </ButtonLink>
          <ButtonLink href="/workshop/new#import" size="lg" variant="secondary">
            <FileUp /> Import a SKILL.md
          </ButtonLink>
        </div>
      </PageHeader>

      <Suspense fallback={<div className="skeleton h-48 w-full" />}>
        <MySkills />
      </Suspense>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold tracking-tight">From idea to income in four steps</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            { icon: PenLine, t: "Write", d: "Start from a proven template or import your SKILL.md. Attach scripts, templates and references." },
            { icon: Gauge, t: "Lint & preview", d: "Live quality score, best-practice tips, secret-leak detection and a pixel-perfect listing preview." },
            { icon: Send, t: "Submit", d: "Our reviewers test your skill on real tasks and reply within 48 hours." },
            { icon: Coins, t: "Earn", d: `Every sale pays you ${formatPrice(Math.round(PRICE_CENTS * CREATOR_SHARE))} (${Math.round(CREATOR_SHARE * 100)}%). Monthly payouts.` },
          ].map((s, i) => (
            <div key={s.t} className="surface p-6">
              <div className="flex items-center justify-between">
                <s.icon className="size-5 text-accent-1" />
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-4 md:grid-cols-2">
        <div className="surface p-8">
          <ShieldCheck className="size-6 text-accent-2" />
          <h3 className="mt-5 text-lg font-semibold">Review guidelines</h3>
          <ul className="mt-4 space-y-2 text-sm text-fg-soft">
            {[
              "Solves a real, specific task better than a plain prompt",
              "Description says what it does and when to use it",
              "Clear workflow, output format and quality checklist",
              "Scripts run as documented — no network calls to unknown hosts",
              "No secrets, no malware, no copyrighted material you don’t own",
              "Honest claims: no fake stats, no guaranteed results",
            ].map((r) => (
              <li key={r} className="flex gap-2">
                <BadgeCheck className="mt-0.5 size-4 shrink-0 text-success" /> {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="surface p-8">
          <Hammer className="size-6 text-accent-3" />
          <h3 className="mt-5 text-lg font-semibold">What sells best</h3>
          <ul className="mt-4 space-y-2 text-sm text-fg-soft">
            {[
              "Narrow, outcome-driven skills (“Shopify product page audit”, not “Marketing”)",
              "Bundled scripts that do real work on files",
              "Templates buyers can reuse every week",
              "3+ example prompts and concrete outcomes",
              "Expert thresholds and decision rules, not generic tips",
            ].map((r) => (
              <li key={r} className="flex gap-2">
                <ArrowRight className="mt-0.5 size-4 shrink-0 text-accent-3" /> {r}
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
      <div className="surface flex flex-wrap items-center justify-between gap-4 p-6">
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
    <section data-testid="my-skills">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { k: "Skills", v: rows.length },
          { k: "Sales", v: totalSales },
          { k: "Earnings", v: formatPrice(earnings) },
        ].map((s) => (
          <div key={s.k} className="surface p-5">
            <div className="text-xs uppercase tracking-wider text-muted">{s.k}</div>
            <div className="mt-2 text-3xl font-semibold tracking-tight">{s.v}</div>
          </div>
        ))}
      </div>
      {rows.length > 0 ? (
        <ul className="mt-6 divide-y divide-border rounded-3xl border border-border bg-card">
          {rows.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-4 p-5">
              <CategoryIcon slug={r.category as CategorySlug} boxed />
              <div className="min-w-0 flex-1">
                <Link href={`/workshop/${r.id}`} className="font-medium hover:underline">
                  {r.title}
                </Link>
                <div className="text-xs text-muted">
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
        <div className="mt-6 rounded-3xl border border-dashed border-border-strong p-10 text-center">
          <p className="text-sm text-muted">You haven’t created a skill yet.</p>
          <ButtonLink href="/workshop/new" className="mt-4">
            <Plus /> Create your first skill
          </ButtonLink>
        </div>
      )}
    </section>
  );
}
