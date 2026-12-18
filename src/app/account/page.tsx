import type { Metadata } from "next";
import { Suspense } from "react";
import { desc, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { site } from "@/lib/config";
import { formatMoney } from "@/lib/pricing";
import { cn, formatDate } from "@/lib/utils";
import { T } from "@/i18n/locale";
import { ProfileForm, TokenManager } from "./account-forms";
import { getSubscription, isEntitled } from "@/lib/subscriptions";
import { getOwnedSlugs } from "@/lib/purchases";
import { ManageSubscriptionButton, UpgradeCta, UpgradeNote } from "./subscription-panel";
import { McpSetup } from "./mcp-setup";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="container-page max-w-5xl pb-20">
      <header className="pb-8 pt-12 md:pt-16">
        <span className="eyebrow">
          <T k="account.eyebrow" />
        </span>
        <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          <T k="account.title" />
        </h1>
      </header>
      <Suspense fallback={<div className="skeleton h-96 rounded-3xl" />}>
        <Account />
      </Suspense>
    </div>
  );
}

const STATUS_TONE: Record<string, string> = {
  paid: "bg-emerald-50 text-emerald-700",
  pending: "bg-amber-50 text-amber-700",
};

async function Account() {
  const user = await requireUser();
  const db = await getDb();
  const [me] = await db.select().from(schema.user).where(eq(schema.user.id, user.id));
  const tokens = await db
    .select({ id: schema.apiToken.id, name: schema.apiToken.name, prefix: schema.apiToken.prefix, lastUsedAt: schema.apiToken.lastUsedAt, createdAt: schema.apiToken.createdAt })
    .from(schema.apiToken)
    .where(eq(schema.apiToken.userId, user.id))
    .orderBy(desc(schema.apiToken.createdAt));
  const orders = await db.select().from(schema.order).where(eq(schema.order.userId, user.id)).orderBy(desc(schema.order.createdAt)).limit(50);
  const sub = await getSubscription(user.id);
  const allAccess = isEntitled(sub);
  const ownsAny = allAccess || (await getOwnedSlugs(user.id)).length > 0;

  return (
    <div className="space-y-5">
      <Section title="account.profile" description="account.profileDesc">
        <ProfileForm name={me.name} bio={me.bio ?? ""} email={me.email} />
      </Section>
      <Section title="account.subscription" description="account.subscriptionDesc" id="subscription">
        {allAccess && sub ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-fg p-5 text-white" data-testid="subscription-active">
            <div>
              <div className="text-[15px] font-semibold">
                <T k="account.allAccess" /> · <T k={sub.plan === "yearly" ? "account.yearly" : "account.monthly"} />
              </div>
              <div className="mt-0.5 text-[13px] text-white/65">
                {sub.currentPeriodEnd ? (
                  <T k={sub.cancelAtPeriodEnd ? "account.ends" : "account.renews"} vars={{ date: formatDate(sub.currentPeriodEnd) }} />
                ) : (
                  <T k="account.active" />
                )}
              </div>
            </div>
            <div className="[&_button]:border-white/20 [&_button]:bg-white/10 [&_button]:text-white [&_button]:shadow-none">
              <ManageSubscriptionButton />
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-bg-sunken p-5">
            <p className="max-w-md text-[14px] text-fg-soft">{sub?.status === "canceled" ? <T k="account.ended" /> : <UpgradeNote />}</p>
            <UpgradeCta />
          </div>
        )}
      </Section>
      <Section title="account.tokens" description="account.tokensDesc">
        <TokenManager
          origin={site.url}
          tokens={tokens.map((t) => ({ ...t, createdAt: formatDate(t.createdAt), lastUsedAt: t.lastUsedAt ? formatDate(t.lastUsedAt) : null }))}
        />
      </Section>
      <Section title="account.mcp" description="account.mcpDesc">
        <McpSetup origin={site.url} entitled={ownsAny} />
      </Section>
      <Section title="account.orders" description="account.ordersDesc">
        {orders.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-[14px]">
              <thead className="text-left text-[11.5px] uppercase tracking-[0.12em] text-muted">
                <tr>
                  <th className="pb-3 font-medium">
                    <T k="account.colOrder" />
                  </th>
                  <th className="pb-3 font-medium">
                    <T k="account.colDate" />
                  </th>
                  <th className="pb-3 font-medium">
                    <T k="account.colItems" />
                  </th>
                  <th className="pb-3 font-medium">
                    <T k="account.colTotal" />
                  </th>
                  <th className="pb-3 font-medium">
                    <T k="account.colStatus" />
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 pr-3 font-mono text-xs text-fg-soft">{o.id}</td>
                    <td className="py-3 pr-3 text-fg-soft">{formatDate(o.createdAt)}</td>
                    <td className="py-3 pr-3 text-fg-soft">{o.items.length}</td>
                    <td className="py-3 pr-3 tabular-nums">{formatMoney(o.totalCents, o.currency)}</td>
                    <td className="py-3">
                      <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium", STATUS_TONE[o.status] ?? "bg-bg-sunken text-muted")}>
                        <T k={`account.status.${o.status}`} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-[14px] text-muted">
            <T k="account.noOrders" />
          </p>
        )}
      </Section>
    </div>
  );
}

/** title / description are message keys. */
function Section({ title, description, children, id }: { title: string; description: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="card-soft grid scroll-mt-24 gap-6 p-6 md:grid-cols-[220px_1fr] md:p-8">
      <div>
        <h2 className="text-[17px] font-semibold tracking-[-0.02em]">
          <T k={title} />
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
          <T k={description} />
        </p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
