/**
 * Localized prices. Every amount is in the currency's minor unit as Polar expects it
 * (cents for most currencies; whole units for zero-decimal JPY and KRW).
 * Prices are set per market (psychological pricing), not live FX conversions.
 * Only currencies Polar can charge in are listed; anything else falls back to USD.
 */

export type PriceKind = "skill" | "monthly" | "yearly";
export type Prices = Record<PriceKind, number>;

export const PRICES: Record<string, Prices> = {
  EUR: { skill: 299, monthly: 999, yearly: 8999 },
  USD: { skill: 299, monthly: 999, yearly: 8999 },
  GBP: { skill: 249, monthly: 899, yearly: 7999 },
  CHF: { skill: 290, monthly: 990, yearly: 8900 },
  CAD: { skill: 399, monthly: 1399, yearly: 12499 },
  AUD: { skill: 449, monthly: 1499, yearly: 13499 },
  NZD: { skill: 499, monthly: 1699, yearly: 14999 },
  JPY: { skill: 450, monthly: 1500, yearly: 13500 },
  CNY: { skill: 2200, monthly: 7200, yearly: 64800 },
  KRW: { skill: 4400, monthly: 14900, yearly: 134000 },
  HKD: { skill: 2400, monthly: 7900, yearly: 69900 },
  SGD: { skill: 399, monthly: 1399, yearly: 12499 },
  INR: { skill: 24900, monthly: 79900, yearly: 699900 },
  IDR: { skill: 4900000, monthly: 15900000, yearly: 139900000 },
  MYR: { skill: 1390, monthly: 4490, yearly: 39900 },
  PHP: { skill: 16900, monthly: 54900, yearly: 499000 },
  THB: { skill: 10900, monthly: 34900, yearly: 319000 },
  BRL: { skill: 1690, monthly: 5490, yearly: 49900 },
  MXN: { skill: 5900, monthly: 18900, yearly: 169900 },
  PLN: { skill: 1299, monthly: 4299, yearly: 38900 },
  CZK: { skill: 7500, monthly: 24900, yearly: 229000 },
  HUF: { skill: 119000, monthly: 399000, yearly: 3590000 },
  DKK: { skill: 2200, monthly: 7400, yearly: 66900 },
  SEK: { skill: 3400, monthly: 10900, yearly: 99900 },
  NOK: { skill: 3400, monthly: 10900, yearly: 99900 },
  RON: { skill: 1499, monthly: 4999, yearly: 44900 },
  TRY: { skill: 9900, monthly: 34900, yearly: 299900 },
  ILS: { skill: 1190, monthly: 3790, yearly: 33900 },
  AED: { skill: 1199, monthly: 3999, yearly: 35900 },
  SAR: { skill: 1199, monthly: 3999, yearly: 35900 },
  ZAR: { skill: 5499, monthly: 17900, yearly: 159900 },
};

export const DEFAULT_CURRENCY = "EUR";
export const ZERO_DECIMAL = new Set(["JPY", "KRW"]);

export function isCurrency(c: string | null | undefined): c is string {
  return !!c && c.toUpperCase() in PRICES;
}

export function normCurrency(c: string | null | undefined): string {
  const u = (c ?? "").toUpperCase();
  return u in PRICES ? u : DEFAULT_CURRENCY;
}

export function priceOf(kind: PriceKind, currency: string): number {
  return PRICES[normCurrency(currency)][kind];
}

/** Minor units → major units for display. */
export function toMajor(amount: number, currency: string) {
  return ZERO_DECIMAL.has(currency.toUpperCase()) ? amount : amount / 100;
}

export function formatMoney(amount: number, currency: string, locale = "en") {
  const cur = currency.toUpperCase();
  const major = toMajor(amount, cur);
  return new Intl.NumberFormat(locale, { style: "currency", currency: cur, minimumFractionDigits: Number.isInteger(major) ? 0 : 2, maximumFractionDigits: 2 }).format(major);
}

/** Yearly saving vs 12 × monthly, rounded down to a whole percent. */
export function yearlySaving(currency: string) {
  const p = PRICES[normCurrency(currency)];
  return Math.floor((1 - p.yearly / (p.monthly * 12)) * 100);
}

/** ISO country → currency (markets Polar can charge). Euro area included. */
const EURO = "AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK MC SM VA AD ME XK".split(" ");
export const COUNTRY_CURRENCY: Record<string, string> = {
  ...Object.fromEntries(EURO.map((c) => [c, "EUR"])),
  US: "USD", PR: "USD", EC: "USD", SV: "USD", PA: "USD",
  GB: "GBP", IM: "GBP", JE: "GBP", GG: "GBP",
  CH: "CHF", LI: "CHF",
  CA: "CAD", AU: "AUD", NZ: "NZD",
  JP: "JPY", CN: "CNY", KR: "KRW", HK: "HKD", MO: "HKD", SG: "SGD", TW: "USD",
  IN: "INR", ID: "IDR", MY: "MYR", PH: "PHP", TH: "THB", VN: "USD",
  BR: "BRL", MX: "MXN", AR: "USD", CL: "USD", CO: "USD", PE: "USD",
  PL: "PLN", CZ: "CZK", HU: "HUF", DK: "DKK", SE: "SEK", NO: "NOK", IS: "EUR", RO: "RON", BG: "EUR",
  TR: "TRY", IL: "ILS", AE: "AED", SA: "SAR", QA: "USD", KW: "USD", EG: "USD", MA: "EUR", TN: "EUR", DZ: "EUR",
  ZA: "ZAR", NG: "USD", KE: "USD",
  RU: "USD", UA: "EUR", BY: "USD", KZ: "USD",
};

export function currencyForCountry(country: string | null | undefined): string | null {
  return country ? (COUNTRY_CURRENCY[country.toUpperCase()] ?? "USD") : null;
}
