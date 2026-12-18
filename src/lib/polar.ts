import "server-only";

/**
 * Minimal Polar (polar.sh) client: checkout sessions + webhook verification.
 * Uses fetch and WebCrypto only, so it runs on Node and Cloudflare Workers.
 *
 * One Polar product ("Yoda Skills — Claude Skills", POLAR_PRODUCT_ID) is sold with an ad-hoc fixed
 * price per checkout (N skills × unit price), and the order id travels in the checkout metadata.
 */

export function polarConfigured() {
  return !!(process.env.POLAR_ACCESS_TOKEN && process.env.POLAR_PRODUCT_ID);
}

function apiBase() {
  return process.env.POLAR_SERVER === "sandbox" ? "https://sandbox-api.polar.sh" : "https://api.polar.sh";
}

export async function polarFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = process.env.POLAR_ACCESS_TOKEN;
  if (!token) throw new Error("POLAR_ACCESS_TOKEN is not configured");
  const res = await fetch(`${apiBase()}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", Accept: "application/json", ...(init.headers ?? {}) },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Polar ${init.method ?? "GET"} ${path} → ${res.status}: ${body.slice(0, 300)}`);
  }
  return (await res.json()) as T;
}

export type PolarCheckout = { id: string; url: string; status: "open" | "expired" | "confirmed" | "succeeded" | "failed"; metadata: Record<string, string | number | boolean> };

export function adHocPrices(amount: number, currency: string) {
  const cur = currency.toLowerCase();
  const fixed = (c: string) => ({ amount_type: "fixed", price_amount: amount, price_currency: c });
  return cur === "eur" ? [fixed("eur")] : [fixed(cur), fixed("eur")];
}

export async function createPolarCheckout(input: {
  amountCents: number;
  currency: string;
  email: string;
  userId: string;
  orderId: string;
  skills: string[];
  successUrl: string;
  returnUrl: string;
}): Promise<PolarCheckout> {
  const productId = process.env.POLAR_PRODUCT_ID!;
  const payload = (withEmail: boolean) =>
    JSON.stringify({
      products: [productId],
      // Ad-hoc fixed price for this cart: the buyer cannot change the amount.
      currency: input.currency.toLowerCase(),
      // Polar requires an entry in the org's default currency (EUR) next to the buyer's one.
      prices: { [productId]: adHocPrices(input.amountCents, input.currency) },
      ...(withEmail ? { customer_email: input.email } : {}),
      external_customer_id: input.userId,
      metadata: { orderId: input.orderId, userId: input.userId, skills: input.skills.join(",").slice(0, 500), count: input.skills.length },
      success_url: input.successUrl,
      return_url: input.returnUrl,
      allow_discount_codes: process.env.POLAR_DISCOUNT_CODES === "true",
    });
  try {
    return await polarFetch<PolarCheckout>("/v1/checkouts/", { method: "POST", body: payload(true) });
  } catch (e) {
    // Polar rejects addresses whose domain cannot receive mail; let the buyer type one on Polar instead.
    if (e instanceof Error && /customer_email/.test(e.message)) return polarFetch<PolarCheckout>("/v1/checkouts/", { method: "POST", body: payload(false) });
    throw e;
  }
}

export async function getPolarCheckout(id: string): Promise<PolarCheckout> {
  return polarFetch<PolarCheckout>(`/v1/checkouts/${encodeURIComponent(id)}`);
}

const enc = new TextEncoder();

function b64(bytes: ArrayBuffer) {
  let s = "";
  for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b);
  return btoa(s);
}

function timingSafeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

/**
 * Verifies a Polar webhook (Standard Webhooks spec). Polar signs with the raw secret string as the
 * HMAC key: base64(HMAC-SHA256(secret, `${id}.${timestamp}.${body}`)), sent as "v1,<sig>" entries.
 */
export async function verifyPolarWebhook(body: string, headers: Headers, secret: string, toleranceSec = 300): Promise<boolean> {
  const id = headers.get("webhook-id");
  const ts = headers.get("webhook-timestamp");
  const sigHeader = headers.get("webhook-signature");
  if (!id || !ts || !sigHeader) return false;
  const now = Math.floor(Date.now() / 1000);
  const t = Number(ts);
  if (!Number.isFinite(t) || Math.abs(now - t) > toleranceSec) return false;
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const expected = b64(await crypto.subtle.sign("HMAC", key, enc.encode(`${id}.${ts}.${body}`)));
  return sigHeader
    .split(" ")
    .map((p) => p.split(",", 2))
    .some(([v, sig]) => v === "v1" && !!sig && timingSafeEqual(sig, expected));
}
