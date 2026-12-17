export const site = {
  name: "SkillList",
  tagline: "The workshop for Claude Skills",
  description:
    "Hundreds of expert-built Claude Agent Skills for SEO, AEO, Blender, Figma, books, code and more. Every skill €2.99. Download, drop into Claude, done.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  twitter: "@skilllist",
} as const;

/** Every skill on the marketplace has the same flat price. */
export const PRICE_CENTS = 299;
export const CURRENCY = "eur";
/** Share of each sale paid to community creators. */
export const CREATOR_SHARE = 0.7;

export function formatPrice(cents: number, currency = CURRENCY, locale = "en-IE") {
  return new Intl.NumberFormat(locale, { style: "currency", currency: currency.toUpperCase() }).format(cents / 100);
}

export const PRICE_LABEL = formatPrice(PRICE_CENTS);
