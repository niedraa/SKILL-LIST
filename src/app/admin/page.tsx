import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { asc, desc, eq, sql } from "drizzle-orm";
import { getCurrentUser, isAdmin } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { getAllSkills } from "@/lib/catalog";
import { PageHeader } from "@/components/page-header";
import { formatPrice } from "@/lib/config";
import { formatMoney } from "@/lib/pricing";
import { formatDate } from "@/lib/utils";
import { paymentsMode } from "@/lib/payments";
import { ModerationItem } from "./moderation-item";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default function AdminPage() {
  return (
    <div className="container-page">
      <PageHeader eyebrow="Admin" title="Control room" />
      <Suspense fallback={<div className="skeleton h-96" />}>
        <Admin />
      </Suspense>
    </div>
  );
}

async function Admin() {
  const user = await getCurrentUser();
  if (!isAdmin(user)) notFound();
  const db = await getDb();
  const [[users], [orders], [revenue], top, pending, recent] = await Promise.all([
    db.select({ n: sql<number>`count(*)::int` }).from(schema.user),
    db.select({ n: sql<number>`count(*)::int` }).from(schema.order).where(eq(schema.order.status, "paid")),
    db.select({ c: sql<number>`coalesce(sum(${schema.purchase.priceCents}),0)::int` }).from(schema.purchase),
    db
      .select({ slug: schema.purchase.skillSlug, n: sql<number>`count(*)::int` })
      .from(schema.purchase)
      .groupBy(schema.purchase.skillSlug)
      .orderBy(desc(sql`count(*)`))
      .limit(10),
    db
      .select({ s: schema.workshopSkill, author: schema.user.name, email: schema.user.email })
      .from(schema.workshopSkill)
      .innerJoin(schema.user, eq(schema.user.id, schema.workshopSkill.authorId))
      .where(eq(schema.workshopSkill.status, "pending"))
      .orderBy(asc(schema.workshopSkill.submittedAt)),
    db.select().from(schema.order).orderBy(desc(schema.order.createdAt)).limit(10),
  ]);
  const skills = await getAllSkills();
  const titles = new Map(skills.map((s) => [s.slug, s.title]));
  const kpis = [
    { k: "Revenue (EUR eq.)", v: formatPrice(Number(revenue.c)) },
    { k: "Paid orders", v: Number(orders.n) },
    { k: "Users", v: Number(users.n) },
    { k: "Listed skills", v: skills.length },
    { k: "In review", v: pending.length },
    { k: "Payments", v: paymentsMode() },
  ];
  return (
    <div className="space-y-10">
      <div className="mt-10 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map((k) => (
          <div key={k.k} className="bg-bg p-5">
            <div className="meta">{k.k}</div>
            <div className="mt-2 font-mono text-2xl tracking-tight">{k.v}</div>
          </div>
        ))}
      </div>

      <section>
        <h2 className="border-b border-fg pb-3 text-lg font-medium tracking-[-0.02em]">Moderation queue</h2>
        <div className="mt-4 space-y-4" data-testid="moderation-queue">
          {pending.length === 0 && <p className="text-sm text-muted">Nothing to review. 🎉</p>}
          {pending.map(({ s, author, email }) => (
            <ModerationItem key={s.id} id={s.id} title={s.title} slug={s.slug} author={`${author} <${email}>`} description={s.description} body={s.body} files={s.files.map((f) => f.path)} submitted={s.submittedAt ? formatDate(s.submittedAt) : ""} />
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="border-t border-fg pt-5">
          <h2 className="text-lg font-medium tracking-tight">Best sellers</h2>
          <ol className="mt-4 space-y-2 text-sm">
            {top.length === 0 && <li className="text-muted">No sales yet.</li>}
            {top.map((t, i) => (
              <li key={t.slug} className="flex justify-between gap-3">
                <span className="truncate text-fg-soft">
                  {i + 1}. {titles.get(t.slug) ?? t.slug}
                </span>
                <span className="tabular-nums">{t.n}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className="border-t border-fg pt-5">
          <h2 className="text-lg font-medium tracking-tight">Recent orders</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {recent.length === 0 && <li className="text-muted">No orders yet.</li>}
            {recent.map((o) => (
              <li key={o.id} className="flex justify-between gap-3">
                <span className="font-mono text-xs text-muted">{o.id}</span>
                <span className="text-fg-soft">
                  {o.items.length} · {formatMoney(o.totalCents, o.currency)} · {o.status} · {o.provider}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
