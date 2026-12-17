"use client";
import { useSyncExternalStore } from "react";

/** Tiny localStorage-backed store with cross-tab sync, safe for SSR. */
export function createLocalStore<T>(key: string, initial: T, validate: (v: unknown) => T) {
  let state: T = initial;
  let hydrated = false;
  const listeners = new Set<() => void>();

  function read() {
    if (hydrated || typeof window === "undefined") return;
    hydrated = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) state = validate(JSON.parse(raw));
    } catch {
      state = initial;
    }
    window.addEventListener("storage", (e) => {
      if (e.key !== key) return;
      try {
        state = e.newValue ? validate(JSON.parse(e.newValue)) : initial;
      } catch {
        state = initial;
      }
      listeners.forEach((l) => l());
    });
  }

  function set(next: T | ((prev: T) => T)) {
    read();
    state = typeof next === "function" ? (next as (p: T) => T)(state) : next;
    try {
      window.localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* quota / private mode */
    }
    listeners.forEach((l) => l());
  }

  function subscribe(l: () => void) {
    read();
    listeners.add(l);
    return () => listeners.delete(l);
  }

  function get() {
    read();
    return state;
  }

  function useStore() {
    return useSyncExternalStore(subscribe, get, () => initial);
  }

  return { get, set, subscribe, useStore };
}

const slugList = (v: unknown): string[] =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && /^[a-z0-9-]{1,80}$/.test(x)))].slice(0, 200) : [];

export const cartStore = createLocalStore<string[]>("skilllist:cart", [], slugList);
export const wishlistStore = createLocalStore<string[]>("skilllist:wishlist", [], slugList);
export const recentStore = createLocalStore<string[]>("skilllist:recent", [], slugList);

export function useCart() {
  const items = cartStore.useStore();
  return {
    items,
    has: (slug: string) => items.includes(slug),
    add: (slug: string) => cartStore.set((p) => (p.includes(slug) ? p : [...p, slug])),
    addMany: (slugs: string[]) => cartStore.set((p) => [...new Set([...p, ...slugs])]),
    remove: (slug: string) => cartStore.set((p) => p.filter((s) => s !== slug)),
    clear: () => cartStore.set([]),
    toggle: (slug: string) => cartStore.set((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug])),
  };
}

export function useWishlist() {
  const items = wishlistStore.useStore();
  return {
    items,
    has: (slug: string) => items.includes(slug),
    toggle: (slug: string) => wishlistStore.set((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [slug, ...p])),
    remove: (slug: string) => wishlistStore.set((p) => p.filter((s) => s !== slug)),
  };
}

export function trackRecent(slug: string) {
  recentStore.set((p) => [slug, ...p.filter((s) => s !== slug)].slice(0, 12));
}
