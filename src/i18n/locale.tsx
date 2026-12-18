"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "./messages/en.json";
import { isLang, matchLang, RTL, type Lang } from "./languages";
import { currencyForCountry, DEFAULT_CURRENCY, formatMoney, isCurrency, normCurrency, priceOf, yearlySaving, type PriceKind } from "@/lib/pricing";

/**
 * Pages are prerendered once (English, EUR). The visitor's language and currency are resolved in the
 * browser: saved choice (cookie) → browser language / edge country → defaults. A tiny inline script
 * (see LocaleScript) hides the page for non-English visitors until their dictionary has loaded, so
 * they never see an English flash.
 */

export type Messages = typeof en;
type Vars = Record<string, string | number>;

const LANG_COOKIE = "sl_lang";
const CUR_COOKIE = "sl_cur";
const ONE_YEAR = 60 * 60 * 24 * 365;
/** Cache-buster for the static dictionaries: changes whenever the English source changes. */
const BUILD = Object.keys(en).length + "-" + JSON.stringify(en).length;

const loaders = Object.fromEntries(
  (["fr", "es", "de", "it", "pt", "nl", "pl", "tr", "ru", "uk", "ja", "zh", "ko", "hi", "id", "ar"] as const).map((l) => [
    l,
    () =>
      fetch(`/i18n/${l}.json?v=${BUILD}`).then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<Messages>;
      }),
  ]),
) as Record<Exclude<Lang, "en">, () => Promise<Messages>>;

function readCookie(name: string) {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}
function writeCookie(name: string, value: string) {
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax`;
}

/** Browser language (first supported one), or English. */
export function detectLang(): Lang {
  const saved = readCookie(LANG_COOKIE);
  if (isLang(saved)) return saved;
  const list = typeof navigator === "undefined" ? [] : [...(navigator.languages ?? []), navigator.language];
  for (const tag of list) {
    const l = matchLang(tag);
    if (l) return l;
  }
  return "en";
}

function regionFromNavigator(): string | null {
  if (typeof navigator === "undefined") return null;
  for (const tag of [...(navigator.languages ?? []), navigator.language]) {
    const m = /^[a-z]{2,3}[-_](?:[A-Za-z]{4}[-_])?([A-Z]{2})$/i.exec(tag ?? "");
    if (m) return m[1].toUpperCase();
  }
  return null;
}

function lookup(dict: unknown, key: string): string | undefined {
  let cur = dict as Record<string, unknown> | undefined;
  for (const part of key.split(".")) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = cur[part] as Record<string, unknown> | undefined;
  }
  return typeof cur === "string" ? cur : undefined;
}

export function interpolate(s: string, vars?: Vars) {
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
}

/** t("cart.items", { n: 3 }) picks `items_one` / `items_other` by the language's plural rules when they exist. */
export function translate(dict: Messages, lang: string, key: string, vars?: Vars) {
  let s: string | undefined;
  if (vars && typeof vars.n === "number") {
    const form = new Intl.PluralRules(lang).select(vars.n);
    s = lookup(dict, `${key}_${form}`) ?? lookup(dict, `${key}_other`) ?? lookup(en, `${key}_${form === "one" ? "one" : "other"}`);
  }
  s ??= lookup(dict, key) ?? lookup(en, key) ?? key;
  return interpolate(s, vars);
}

type Ctx = {
  lang: Lang;
  dir: "ltr" | "rtl";
  currency: string;
  ready: boolean;
  t: (key: string, vars?: Vars) => string;
  /** Localized price of a product, optionally × a quantity. */
  price: (kind: PriceKind, qty?: number) => string;
  /** Any amount in minor units of the current currency. */
  money: (amount: number, currency?: string) => string;
  amount: (kind: PriceKind) => number;
  saving: number;
  setLang: (l: Lang) => void;
  setCurrency: (c: string) => void;
};

const LocaleCtx = createContext<Ctx | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [dict, setDict] = useState<Messages>(en);
  const [currency, setCur] = useState<string>(DEFAULT_CURRENCY);
  const [ready, setReady] = useState(false);

  const applyLang = useCallback(async (l: Lang) => {
    try {
      const d = l === "en" ? en : await loaders[l]();
      setDict(d);
      setLangState(l);
      document.documentElement.lang = l;
      document.documentElement.dir = RTL.has(l) ? "rtl" : "ltr";
    } catch (e) {
      console.error("[i18n] could not load", l, e);
    } finally {
      document.documentElement.classList.remove("i18n-pending");
      setReady(true);
    }
  }, []);

  useEffect(() => {
    // Language comes from the browser, which only exists after hydration: an effect is the right place.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void applyLang(detectLang());

    let alive = true;
    void (async () => {
      await Promise.resolve();
      const saved = readCookie(CUR_COOKIE);
      if (isCurrency(saved)) return alive && setCur(normCurrency(saved));
      const fromNav = currencyForCountry(regionFromNavigator());
      if (fromNav && alive) setCur(fromNav);
      try {
        const r = await fetch("/api/geo", { cache: "no-store" });
        const j = r.ok ? ((await r.json()) as { country?: string | null }) : null;
        const c = currencyForCountry(j?.country);
        if (!alive || !c) return;
        setCur(c);
        writeCookie(CUR_COOKIE, c);
      } catch {
        /* offline: keep the browser-derived currency */
      }
    })();
    return () => {
      alive = false;
    };
  }, [applyLang]);

  const value = useMemo<Ctx>(() => {
    const fmtLocale = lang === "zh" ? "zh-CN" : lang;
    return {
      lang,
      dir: RTL.has(lang) ? "rtl" : "ltr",
      currency,
      ready,
      t: (key, vars) => translate(dict, lang, key, vars),
      price: (kind, qty = 1) => formatMoney(priceOf(kind, currency) * qty, currency, fmtLocale),
      money: (amount, cur = currency) => formatMoney(amount, cur, fmtLocale),
      amount: (kind) => priceOf(kind, currency),
      saving: yearlySaving(currency),
      setLang: (l) => {
        writeCookie(LANG_COOKIE, l);
        void applyLang(l);
      },
      setCurrency: (c) => {
        const n = normCurrency(c);
        writeCookie(CUR_COOKIE, n);
        setCur(n);
      },
    };
  }, [lang, dict, currency, ready, applyLang]);

  return <LocaleCtx.Provider value={value}>{children}</LocaleCtx.Provider>;
}

const fallback: Ctx = {
  lang: "en",
  dir: "ltr",
  currency: DEFAULT_CURRENCY,
  ready: false,
  t: (key, vars) => translate(en, "en", key, vars),
  price: (kind, qty = 1) => formatMoney(priceOf(kind, DEFAULT_CURRENCY) * qty, DEFAULT_CURRENCY, "en"),
  money: (amount, cur = DEFAULT_CURRENCY) => formatMoney(amount, cur, "en"),
  amount: (kind) => priceOf(kind, DEFAULT_CURRENCY),
  saving: yearlySaving(DEFAULT_CURRENCY),
  setLang: () => {},
  setCurrency: () => {},
};

export function useLocale(): Ctx {
  return useContext(LocaleCtx) ?? fallback;
}

export function useT() {
  return useLocale().t;
}

/** Translated text, usable from server components. */
export function T({ k, vars }: { k: string; vars?: Vars }) {
  return <>{useLocale().t(k, vars)}</>;
}

/** Localized price, usable from server components. */
export function Price({ kind, qty, className, testId }: { kind: PriceKind; qty?: number; className?: string; testId?: string }) {
  const { price } = useLocale();
  return (
    <span className={className} data-testid={testId} suppressHydrationWarning>
      {price(kind, qty)}
    </span>
  );
}

/** Inline, render-blocking: hides the page for non-English visitors until their dictionary is in (max 1.2 s). */
export function LocaleScript() {
  const codes = JSON.stringify(Object.keys(loaders));
  const js = `(function(){try{var d=document.documentElement,m=document.cookie.match(/(?:^|; )sl_lang=([^;]*)/),c=${codes},l=m?m[1]:null;if(!l||(l!=="en"&&c.indexOf(l)<0)){l="en";var n=(navigator.languages||[]).concat(navigator.language||[]);for(var i=0;i<n.length;i++){var b=String(n[i]).toLowerCase().split(/[-_]/)[0];if(b==="en")break;if(c.indexOf(b)>=0){l=b;break}}}if(l!=="en"){d.lang=l;if(l==="ar")d.dir="rtl";d.classList.add("i18n-pending");setTimeout(function(){d.classList.remove("i18n-pending")},1200)}}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
