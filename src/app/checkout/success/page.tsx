import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { CheckCircle2, Clock, Download } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getDb, schema } from "@/lib/db";
import { syncStripeSession } from "@/lib/payments";
import { getAllSkills } from "@/lib/catalog";
import { CategoryIcon } from "@/components/category-icon";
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
  let orderId = typeof sp.order === "string" ? sp.order : null;
  if (typeof sp.session_id === "string") orderId = (await syncStripeSession(sp.session_id, user.id).catch(() => null)) ?? orderId;
  if (!orderId) redirect("/library");
  const db = await getDb();
  const [order] = await db.select().from(schema.order).where(and(eq(schema.order.id, orderId), eq(schema.order.userId, user.id)));
  if (!order) redirect("/library");
  const all = await getAllSkills();
  const items = order.items.map((slug) => all.find((s) => s.slug === slug)).filter((s) => !!s);
  const paid = order.status === "paid";

  return (
    <div className="surface p-8 text-center md:p-12" data-testid="checkout-success">
      <ClearCart slugs={order.items} />
      {paid ? <CheckCircle2 className="mx-auto size-14 text-success" /> : <Clock className="mx-auto size-14 text-warning" />}
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">{paid ? "Your skills are ready" : "Payment processing…"}</h1>
      <p className="mt-3 text-muted">
        {paid ? `Order ${order.id} · ${formatPrice(order.totalCents)} · a receipt is on its way to ${user.email}.` : "This usually takes a few seconds. Refresh this page or check your library shortly."}
      </p>
      <ul className="mt-10 space-y-2 text-left">
        {items.map((s) => (
          <li key={s.slug} className="flex items-center gap-4 rounded-2xl border border-border p-4">
            <CategoryIcon slug={s.category} boxed />
            <span className="flex-1 font-medium">{s.title}</span>
            {paid && (
              <a href={`/api/v1/skills/${s.slug}/download`} className={buttonClass("secondary", "sm")} download>
                <Download /> .zip
              </a>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/library">Open my library</ButtonLink>
        <ButtonLink href="/docs" variant="secondary">
          How to install
        </ButtonLink>
      </div>
    </div>
  );
}
