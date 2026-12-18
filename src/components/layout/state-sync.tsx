"use client";

import { useEffect, useRef } from "react";
import { useSession } from "@/lib/auth-client";
import { cartStore, recentStore, wishlistStore } from "@/lib/local-store";
import { useLocale } from "@/i18n/locale";
import { isLang } from "@/i18n/languages";

type ServerState = { cart: string[]; wishlist: string[]; recent: string[]; lang: string | null; currency: string | null; version: number };

const PULL_EVERY = 15_000;
const PUSH_DELAY = 500;
const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);
const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

/**
 * Keeps a signed-in visitor's cart, wishlist, recently viewed, language and currency in the database
 * and in step across their devices and tabs. Signed-out visitors keep using localStorage only.
 */
export function StateSync() {
  const { data } = useSession();
  const userId = data?.user?.id;
  const { lang, currency, setLang, setCurrency } = useLocale();
  const live = useRef<{ push: () => void; ready: boolean } | null>(null);
  const locale = useRef({ lang, currency, setLang, setCurrency });
  useEffect(() => {
    locale.current = { lang, currency, setLang, setCurrency };
  });

  useEffect(() => {
    if (!userId) return;
    let alive = true;
    let version = 0;
    let dirty = false;
    let applying = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const snapshot = () => ({ cart: cartStore.get(), wishlist: wishlistStore.get(), recent: recentStore.get(), lang: locale.current.lang, currency: locale.current.currency });

    const apply = (s: ServerState) => {
      applying = true;
      if (!same(cartStore.get(), s.cart)) cartStore.set(s.cart);
      if (!same(wishlistStore.get(), s.wishlist)) wishlistStore.set(s.wishlist);
      if (!same(recentStore.get(), s.recent)) recentStore.set(s.recent);
      applying = false;
      if (s.lang && isLang(s.lang) && s.lang !== locale.current.lang) locale.current.setLang(s.lang);
      if (s.currency && s.currency !== locale.current.currency) locale.current.setCurrency(s.currency);
      version = s.version;
    };

    const push = async () => {
      clearTimeout(timer);
      try {
        const r = await fetch("/api/me/state", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapshot()), keepalive: true });
        if (r.ok && alive) {
          version = ((await r.json()) as ServerState).version;
          dirty = false;
        }
      } catch {
        /* offline: retried on the next change or focus */
      }
    };
    const schedule = () => {
      if (applying) return;
      dirty = true;
      clearTimeout(timer);
      timer = setTimeout(push, PUSH_DELAY);
    };

    const pull = async () => {
      if (dirty || document.visibilityState !== "visible") return;
      try {
        const r = await fetch("/api/me/state", { cache: "no-store" });
        if (!r.ok || !alive || dirty) return;
        const s = (await r.json()) as ServerState;
        if (s.version > version) apply(s);
      } catch {
        /* offline */
      }
    };

    // First sync on this device for this session: merge what was collected while signed out.
    void (async () => {
      try {
        const r = await fetch("/api/me/state", { cache: "no-store" });
        if (!r.ok || !alive) return;
        const s = (await r.json()) as ServerState;
        const merged: ServerState = {
          ...s,
          cart: union(s.cart, cartStore.get()).slice(0, 100),
          wishlist: union(s.wishlist, wishlistStore.get()).slice(0, 200),
          recent: union(recentStore.get(), s.recent).slice(0, 12),
        };
        apply(merged);
        const changed = !same(merged.cart, s.cart) || !same(merged.wishlist, s.wishlist) || !same(merged.recent, s.recent) || !s.lang || !s.currency;
        if (changed) await push();
        if (live.current) live.current.ready = true;
      } catch {
        /* offline: local stores keep working */
      }
    })();

    live.current = { push: schedule, ready: false };
    const unsub = [cartStore.subscribe(schedule), wishlistStore.subscribe(schedule), recentStore.subscribe(schedule)];
    const onFocus = () => void pull();
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onFocus);
    const every = setInterval(pull, PULL_EVERY);
    const flush = () => dirty && void push();
    window.addEventListener("pagehide", flush);
    return () => {
      alive = false;
      live.current = null;
      clearTimeout(timer);
      clearInterval(every);
      unsub.forEach((u) => u());
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onFocus);
      window.removeEventListener("pagehide", flush);
    };
  }, [userId]);

  // Language / currency changes (picker or detection) are saved too, once the first sync is done.
  useEffect(() => {
    if (live.current?.ready) live.current.push();
  }, [lang, currency]);

  return null;
}
