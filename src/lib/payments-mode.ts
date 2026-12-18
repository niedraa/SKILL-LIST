import { polarConfigured } from "./polar";

export type PaymentsMode = "polar" | "stripe" | "demo" | "disabled";

/** Which checkout runs: Polar when configured, then Stripe, then a free demo outside production. */
export function paymentsMode(): PaymentsMode {
  if (polarConfigured()) return "polar";
  if (process.env.STRIPE_SECRET_KEY) return "stripe";
  if (process.env.NODE_ENV !== "production" || process.env.ENABLE_DEMO_CHECKOUT === "true") return "demo";
  return "disabled";
}
