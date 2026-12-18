export const site = {
  name: "Yoda Skills",
  tagline: "Expert AI skills for Claude, ChatGPT, Gemini & every AI",
  description:
    "Expert-built AI skills for Claude, ChatGPT, Gemini, Cursor, Copilot and any AI — SEO, Blender, Figma, books, code, careers and more. Each tested on a real task. From €2.99 each or €9.99/month for everything, MCP included. Prices in your currency.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  twitter: "@yodaskills",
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

/** All-access subscription: every official skill, every export format and the MCP server. */
export const PLANS = {
  monthly: { cents: 999, interval: "month", label: "€9.99", per: "/ month" },
  yearly: { cents: 8999, interval: "year", label: "€89.99", per: "/ year", monthlyEquivalent: "€7.50" },
} as const;
export type PlanId = keyof typeof PLANS;
