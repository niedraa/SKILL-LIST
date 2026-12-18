import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COUNTRY_CURRENCY, currencyForCountry, formatMoney, isCurrency, normCurrency, PRICES, priceOf, yearlySaving, ZERO_DECIMAL } from "@/lib/pricing";
import { LANG_CODES, matchLang } from "@/i18n/languages";
import { interpolate, translate, type Messages } from "@/i18n/locale";
import { adHocPrices } from "@/lib/polar";

const dir = join(process.cwd(), "src/i18n/messages");
const load = (l: string) => JSON.parse(readFileSync(join(dir, `${l}.json`), "utf8")) as Record<string, unknown>;
function flat(o: Record<string, unknown>, prefix = ""): Record<string, string> {
  return Object.entries(o).reduce<Record<string, string>>((acc, [k, v]) => {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") acc[key] = v;
    else Object.assign(acc, flat(v as Record<string, unknown>, key));
    return acc;
  }, {});
}
const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("pricing", () => {
  it("has the three products in every currency, monthly at the 9.99 tier", () => {
    for (const [cur, p] of Object.entries(PRICES)) {
      expect(p.skill, cur).toBeGreaterThan(0);
      expect(p.yearly, cur).toBeLessThan(p.monthly * 12);
      expect(p.monthly, cur).toBeGreaterThan(p.skill);
    }
    expect(PRICES.EUR).toEqual({ skill: 299, monthly: 999, yearly: 8999 });
    expect(PRICES.USD.monthly).toBe(999);
  });
  it("maps countries to currencies Polar can charge", () => {
    expect(currencyForCountry("FR")).toBe("EUR");
    expect(currencyForCountry("us")).toBe("USD");
    expect(currencyForCountry("JP")).toBe("JPY");
    expect(currencyForCountry("CN")).toBe("CNY");
    expect(currencyForCountry("GB")).toBe("GBP");
    expect(currencyForCountry("ZZ")).toBe("USD");
    expect(currencyForCountry(null)).toBeNull();
    for (const c of Object.values(COUNTRY_CURRENCY)) expect(isCurrency(c), c).toBe(true);
  });
  it("formats money per currency and locale", () => {
    expect(formatMoney(999, "EUR", "en")).toBe("€9.99");
    expect(formatMoney(999, "USD", "en")).toBe("$9.99");
    expect(formatMoney(1500, "JPY", "en")).toBe("¥1,500");
    expect(formatMoney(999, "EUR", "fr")).toMatch(/^9,99\s€$/);
    expect(formatMoney(7200, "CNY", "zh-CN")).toBe("¥72");
    expect(ZERO_DECIMAL.has("KRW")).toBe(true);
  });
  it("normalises unknown currencies to EUR and computes the yearly saving", () => {
    expect(normCurrency("xyz")).toBe("EUR");
    expect(priceOf("monthly", "usd")).toBe(999);
    expect(yearlySaving("EUR")).toBe(24);
  });
  it("adds the EUR entry Polar requires for ad-hoc prices", () => {
    expect(adHocPrices(299, "EUR")).toHaveLength(1);
    expect(adHocPrices(450, "JPY").map((p) => p.price_currency)).toEqual(["jpy", "eur"]);
  });
});

describe("i18n", () => {
  const en = flat(load("en"));
  it("resolves browser language tags", () => {
    expect(matchLang("zh-CN")).toBe("zh");
    expect(matchLang("pt-BR")).toBe("pt");
    expect(matchLang("xx")).toBeNull();
  });
  it("interpolates and pluralises with English fallback", () => {
    expect(interpolate("{a} and {b}", { a: 1, b: "x" })).toBe("1 and x");
    const dict = load("en") as Messages;
    expect(translate(dict, "en", "header.cartAria", { n: 1 })).toBe("Cart, 1 item");
    expect(translate(dict, "en", "header.cartAria", { n: 3 })).toBe("Cart, 3 items");
    expect(translate({} as Messages, "fr", "nav.pricing")).toBe("Pricing");
    expect(translate(dict, "en", "does.not.exist")).toBe("does.not.exist");
  });
  it("ships a complete dictionary for every language, with the same placeholders", () => {
    const files = readdirSync(dir).map((f) => f.replace(/\.json$/, ""));
    for (const l of LANG_CODES) {
      expect(files, l).toContain(l);
      if (l === "en") continue;
      const d = flat(load(l));
      for (const [k, v] of Object.entries(en)) {
        // Plural forms may differ per language (_one/_few/_many/_other); only the base must resolve.
        if (/_(one|other)$/.test(k)) {
          const base = k.replace(/_(one|other)$/, "");
          expect(Object.keys(d).some((x) => x.startsWith(`${base}_`)), `${l}: ${base}_*`).toBe(true);
          continue;
        }
        expect(d[k], `${l}: ${k}`).toBeTypeOf("string");
        expect(vars(d[k]), `${l}: ${k} placeholders`).toEqual(vars(v));
      }
    }
  });
});
