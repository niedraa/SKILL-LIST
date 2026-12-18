import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { syncPolarCheckout, syncStripeSession } from "@/lib/payments";
import { syncSubscriptionCheckout } from "@/lib/subscriptions";
import { getAllSkills } from "@/lib/catalog";
import { SkillArt } from "@/components/skill-art";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { formatMoney } from "@/lib/pricing";
import { T } from "@/i18n/locale";
import { ClearCart } from "./clear-cart";
import { AutoRefresh, SendLink } from "./guest-bits";
import { consumeClaim, currentClaim, isPasswordless, type Claim } from "@/lib/guest";
import { signInUrlFor } from "@/lib/auth";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

export default function SuccessPage(props: PageProps<"/checkout/success">) {
  return (
    <div className="container-page max-w-3xl py-16">
      <Suspense fallback={<div className="skeleton h-80 w-full rounded-3xl" />}>
        <Success searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function Success({ searchParams }: { searchParams: PageProps<"/checkout/success">["searchParams"] }) {
  const sp = await searchParams;
  const user = await getCurrentUser();
  // Guests pay without an account: this browser holds a one-time claim for its checkout.
  const claim = user ? null : await currentClaim();
  const uid = user?.id ?? claim?.userId;
  if (!uid) redirect("/sign-in?next=/library");

  if (typeof sp.subscription_checkout === "string" || sp.subscribed) {
    if (typeof sp.subscription_checkout === "string") await syncSubscriptionCheckout(sp.subscription_checkout, uid).catch((e) => console.error("[sub-sync]", e));
    if (user) redirect("/account?subscribed=1#subscription");
    if (claim?.kind !== "subscription") redirect("/sign-in?next=/account");
    const db = await getDb();
    const [sub] = await db.select().from(schema.subscription).where(eq(schema.subscription.id, claim.refId));
    if (sub && (sub.status === "active" || sub.status === "trialing")) return finishGuest(claim, "/account?subscribed=1#subscription");
    return <Processing />;
  }

  let orderId = typeof sp.order === "string" ? sp.order : claim?.kind === "order" ? claim.refId : null;
  if (typeof sp.session_id === "string") orderId = (await syncStripeSession(sp.session_id, uid).catch(() => null)) ?? orderId;
  if (typeof sp.checkout_id === "string") orderId = (await syncPolarCheckout(sp.checkout_id, uid).catch(() => null)) ?? orderId;
  if (!orderId) redirect(user ? "/library" : "/");
  const db = await getDb();
  const [order] = await db.select().from(schema.order).where(and(eq(schema.order.id, orderId), eq(schema.order.userId, uid)));
  if (!order) redirect(user ? "/library" : "/");
  if (!user) {
    if (order.status !== "paid" || claim?.kind !== "order" || claim.refId !== order.id) return <Processing />;
    return finishGuest(claim, `/checkout/success?order=${order.id}`);
  }
  const all = await getAllSkills();
  const items = order.items.map((slug) => all.find((s) => s.slug === slug)).filter((s) => !!s);
  const paid = order.status === "paid";

  return (
    <div className="card-soft p-7 md:p-10" data-testid="checkout-success">
      <ClearCart slugs={order.items} />
      {!paid && <AutoRefresh />}
      <div className="flex flex-col items-center text-center">
        <span className={paid ? "grid size-12 place-items-center rounded-full bg-emerald-50 text-emerald-600" : "grid size-12 place-items-center rounded-full bg-bg-sunken text-muted"} aria-hidden>
          {paid ? (
            <svg viewBox="0 0 12 12" className="size-5">
              <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <span className="size-4 animate-spin rounded-full border-[1.5px] border-current border-r-transparent" />
          )}
        </span>
        <div className="eyebrow mt-5">
          <T k={paid ? "checkout.complete" : "checkout.processing"} />
        </div>
        <h1 className="mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          <T k={paid ? "checkout.readyTitle" : "checkout.processingTitle"} />
        </h1>
        <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-muted">
          {paid ? (
            <T k="checkout.receipt" vars={{ id: order.id, total: formatMoney(order.totalCents, order.currency), email: user.email }} />
          ) : (
            <T k="checkout.processingBody" />
          )}
        </p>
      </div>
      <ul className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border">
        {items.map((s) => (
          <li key={s.slug} className="flex items-center gap-4 bg-bg-elev px-4 py-3">
            <span className="w-14 shrink-0 overflow-hidden rounded-xl border border-border">
              <SkillArt slug={s.slug} category={s.category} tools={s.tools} title={s.title} size="thumb" />
            </span>
            <span className="flex-1 text-[15px] font-medium tracking-[-0.01em]">{s.title}</span>
            {paid && (
              <a href={`/api/v1/skills/${s.slug}/download`} className={buttonClass("secondary", "sm")} download>
                <T k="checkout.download" />
              </a>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/library">
          <T k="checkout.openLibrary" />
        </ButtonLink>
        <ButtonLink href="/docs" variant="secondary">
          <T k="checkout.howInstall" />
        </ButtonLink>
      </div>
    </div>
  );
}

/** Payment confirmed for a guest: sign this browser in (new account) or ask the owner to sign in. */
async function finishGuest(claim: Claim, next: string) {
  if (claim.autoLogin && (await isPasswordless(claim.userId)) && (await consumeClaim(claim.id))) {
    const url = await signInUrlFor(claim.email, next);
    if (url) redirect(url);
  }
  return (
    <div className="card-soft flex flex-col items-center p-7 text-center md:p-10" data-testid="guest-paid">
      <ClearCart slugs={[]} all />
      <span className="grid size-12 place-items-center rounded-full bg-emerald-50 text-emerald-600" aria-hidden>
        <svg viewBox="0 0 12 12" className="size-5">
          <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h1 className="mt-5 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.04em]">
        <T k="checkout.guestPaidTitle" />
      </h1>
      <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">
        <T k="checkout.guestPaidBody" vars={{ email: claim.email }} />
      </p>
      <SendLink email={claim.email} next={next} />
    </div>
  );
}

function Processing() {
  return (
    <div className="card-soft flex flex-col items-center p-7 text-center md:p-10" data-testid="checkout-processing">
      <AutoRefresh />
      <span className="size-6 animate-spin rounded-full border-2 border-current border-r-transparent text-muted" aria-hidden />
      <h1 className="mt-5 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.04em]">
        <T k="checkout.processingTitle" />
      </h1>
      <p className="mt-3 max-w-md text-[14.5px] text-muted">
        <T k="checkout.processingBody" />
      </p>
    </div>
  );
}
