"use client";
import { useEffect, useState } from "react";
import type { SkillStats } from "./search";

let statsPromise: Promise<Record<string, SkillStats>> | null = null;
let ownedPromise: Promise<string[]> | null = null;

export function useStats() {
  const [stats, setStats] = useState<Record<string, SkillStats>>({});
  useEffect(() => {
    statsPromise ??= fetch("/api/stats")
      .then((r) => (r.ok ? r.json() : { stats: {} }))
      .then((d) => d.stats ?? {})
      .catch(() => ({}));
    let alive = true;
    statsPromise.then((s) => alive && setStats(s));
    return () => {
      alive = false;
    };
  }, []);
  return stats;
}

export function useOwned() {
  const [owned, setOwned] = useState<Set<string>>(new Set());
  useEffect(() => {
    ownedPromise ??= fetch("/api/me/owned", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { owned: [] }))
      .then((d) => d.owned ?? [])
      .catch(() => []);
    let alive = true;
    ownedPromise.then((o) => alive && setOwned(new Set(o)));
    return () => {
      alive = false;
    };
  }, []);
  return owned;
}

export function invalidateOwned() {
  ownedPromise = null;
}
