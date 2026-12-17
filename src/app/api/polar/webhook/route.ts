import { handlePolarEvent } from "@/lib/payments";
import { verifyPolarWebhook } from "@/lib/polar";

/** Polar webhook: order.paid / checkout.updated fulfil the order, order.refunded revokes it. */
export async function POST(req: Request) {
  const secret = process.env.POLAR_WEBHOOK_SECRET;
  if (!secret) return new Response("Polar webhook not configured", { status: 501 });
  const raw = await req.text();
  if (!(await verifyPolarWebhook(raw, req.headers, secret))) return new Response("Invalid signature", { status: 403 });
  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }
  try {
    await handlePolarEvent(event);
  } catch (e) {
    console.error("[polar:webhook]", e);
    return new Response("Handler error", { status: 500 });
  }
  return new Response(null, { status: 202 });
}
