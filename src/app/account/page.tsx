import type { Metadata } from "next";
import { Suspense } from "react";
import { desc, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { formatPrice, site } from "@/lib/config";
import { formatDate } from "@/lib/utils";
import { ProfileForm, TokenManager } from "./account-forms";
import { getSubscription, isEntitled } from "@/lib/subscriptions";
import { getOwnedSlugs } from "@/lib/purchases";
import { ManageSubscriptionButton, UpgradeCta } from "./subscription-panel";
import { McpSetup } from "./mcp-setup";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export default function AccountPage() {
  return (
    <div className="container-page max-w-4xl">
      <PageHeader eyebrow="Account" title="Settings" />
      <Suspense fallback={<div className="skeleton h-96" />}>
        <Account />
      </Suspense>
    </div>
  );
}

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
    <div>
      <Section title="Profile" description="Your public creator name appears on skills you publish in the Workshop.">
        <ProfileForm name={me.name} bio={me.bio ?? ""} email={me.email} />
      </Section>
      <Section title="Subscription" description="All-access: every official skill, every AI export and the MCP server." id="subscription">
        {allAccess && sub ? (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 p-5 text-white" data-testid="subscription-active">
            <div>
              <div className="text-[15px] font-semibold">All-access · {sub.plan === "yearly" ? "Yearly" : "Monthly"}</div>
              <div className="text-[13px] text-white/80">
                {sub.currentPeriodEnd ? `${sub.cancelAtPeriodEnd ? "Ends" : "Renews"} ${formatDate(sub.currentPeriodEnd)}` : "Active"}
              </div>
            </div>
            <div className="[&_button]:border-white/30 [&_button]:bg-white/15 [&_button]:text-white">
              <ManageSubscriptionButton />
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border p-5">
            <p className="text-sm text-muted">{sub?.status === "canceled" ? "Your All-access subscription has ended." : "You're on pay-per-skill. Unlock every skill for €20/month or €192/year."}</p>
            <UpgradeCta />
          </div>
        )}
      </Section>
      <Section title="API tokens" description="Download skills you own from scripts, CI or dotfiles. Tokens are shown once — store them safely.">
        <TokenManager
          origin={site.url}
          tokens={tokens.map((t) => ({ ...t, createdAt: formatDate(t.createdAt), lastUsedAt: t.lastUsedAt ? formatDate(t.lastUsedAt) : null }))}
        />
      </Section>
      <Section title="MCP server" description="Let Claude, Cursor or VS Code search SkillList and load your skills on demand.">
        <McpSetup origin={site.url} entitled={ownsAny} />
      </Section>
      <Section title="Orders" description="Your purchase history.">
        {orders.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Items</th>
                  <th className="pb-3 font-medium">Total</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 font-mono text-xs">{o.id}</td>
                    <td className="py-3 text-fg-soft">{formatDate(o.createdAt)}</td>
                    <td className="py-3 text-fg-soft">{o.items.length}</td>
                    <td className="py-3 tabular-nums">{formatPrice(o.totalCents)}</td>
                    <td className="py-3">
                      <Badge tone={o.status === "paid" ? "success" : o.status === "pending" ? "warning" : "danger"}>{o.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-muted">No orders yet.</p>
        )}
      </Section>
    </div>
  );
}

function Section({ title, description, children, id }: { title: string; description: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="grid scroll-mt-20 gap-6 border-b border-border py-10 md:grid-cols-[220px_1fr]">
      <div>
        <h2 className="text-lg font-medium tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
