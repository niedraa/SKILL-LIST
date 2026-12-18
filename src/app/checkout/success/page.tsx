import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { syncPolarCheckout, syncStripeSession } from "@/lib/payments";
import { syncSubscriptionCheckout } from "@/lib/subscriptions";
import { getAllSkills } from "@/lib/catalog";
import { catNo } from "@/lib/format";
import { SkillArt } from "@/components/skill-art";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { formatPrice } from "@/lib/config";
import { ClearCart } from "./clear-cart";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default function SuccessPage(props: PageProps<"/checkout/success">) {
  return (
    <div className="container-page max-w-3xl py-16">
      <Suspense fallback={<div className="skeleton h-80 w-full" />}>
        <Success searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function Success({ searchParams }: { searchParams: PageProps<"/checkout/success">["searchParams"] }) {
  const sp = await searchParams;
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in?next=/library");
  if (typeof sp.subscription_checkout === "string") {
    await syncSubscriptionCheckout(sp.subscription_checkout, user.id).catch((e) => console.error("[sub-sync]", e));
    redirect("/account?subscribed=1#subscription");
  }
  let orderId = typeof sp.order === "string" ? sp.order : null;
  if (typeof sp.session_id === "string") orderId = (await syncStripeSession(sp.session_id, user.id).catch(() => null)) ?? orderId;
  if (typeof sp.checkout_id === "string") orderId = (await syncPolarCheckout(sp.checkout_id, user.id).catch(() => null)) ?? orderId;
  if (!orderId) redirect("/library");
  const db = await getDb();
  const [order] = await db.select().from(schema.order).where(and(eq(schema.order.id, orderId), eq(schema.order.userId, user.id)));
  if (!order) redirect("/library");
  const all = await getAllSkills();
  const items = order.items.map((slug) => all.find((s) => s.slug === slug)).filter((s) => !!s);
  const paid = order.status === "paid";

  return (
    <div className="border-t border-fg pt-10" data-testid="checkout-success">
      <ClearCart slugs={order.items} />
      <div className="meta">{paid ? "Order complete" : "Processing"}</div>
      <h1 className="mt-4 text-[clamp(1.7rem,3vw,2.5rem)] font-medium leading-none tracking-[-0.045em]">{paid ? "Your skills are ready" : "Payment processing…"}</h1>
      <p className="mt-3 text-muted">
        {paid ? `Order ${order.id} · ${formatPrice(order.totalCents)} · a receipt is on its way to ${user.email}.` : "This usually takes a few seconds. Refresh this page or check your library shortly."}
      </p>
      <ul className="mt-10 divide-y divide-border border-y border-border">
        {items.map((s) => (
          <li key={s.slug} className="flex items-baseline gap-4 py-3">
            <span className="w-16 shrink-0 self-center border border-border"><SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} size="thumb" /></span>
              <span className="w-12 shrink-0 font-mono text-[10.5px] text-muted">{catNo(s.no)}</span>
            <span className="flex-1 text-[15px]">{s.title}</span>
            {paid && (
              <a href={`/api/v1/skills/${s.slug}/download`} className={buttonClass("secondary", "sm")} download>
                Download .zip
              </a>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/library">Open my library</ButtonLink>
        <ButtonLink href="/docs" variant="secondary">
          How to install
        </ButtonLink>
      </div>
    </div>
  );
}
