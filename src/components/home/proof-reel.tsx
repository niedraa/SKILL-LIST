"use client";
/* eslint-disable @next/next/no-img-element -- pre-sized static proof assets */

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/i18n/locale";

export type ReelItem = { slug: string; title: string; craft: string; headline: string; stat?: { label: string; value: string }; thumb: { src: string; width: number; height: number; alt: string } };

const DURATION = 5200;
const MOTION = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** Auto-advancing reel of real verified runs (renders, charts, screenshots). Pauses on hover/focus. */
export function ProofReel({ items }: { items: ReelItem[] }) {
  const [i, setI] = useState(0);
  const { t } = useLocale();
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION).matches, () => false);

  useEffect(() => {
    if (paused || reduced || items.length < 2) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, reduced, items.length]);

  if (!items.length) return null;
  const cur = items[i];
  return (
    <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)} data-testid="proof-reel">
      <div className="card-soft overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-[12px] font-medium">
          <span className="flex items-center gap-2 text-emerald-700">
            <span className="inline-block size-1.5 animate-pulse rounded-full bg-emerald-500" /> {t("proof.verifiedRuns")}
          </span>
          <span className="tabular-nums text-muted">
            {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
        </div>
        <Link href={`/skills/${cur.slug}#proof`} className="group relative block aspect-[16/10] overflow-hidden bg-bg-sunken" aria-label={`${cur.title}: ${cur.headline}`}>
          {items.map((it, n) => (
            <img
              key={it.slug}
              src={it.thumb.src}
              width={it.thumb.width}
              height={it.thumb.height}
              alt={it.thumb.alt}
              loading={n === 0 ? "eager" : "lazy"}
              decoding="async"
              className={`absolute inset-0 size-full object-contain p-3 transition-[opacity,transform] duration-700 ease-out ${n === i ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"}`}
            />
          ))}
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[12px] font-medium shadow-sm ring-1 ring-black/5 backdrop-blur">{cur.craft}</span>
          {cur.stat && (
            <span className="absolute bottom-3 right-3 rounded-2xl bg-white/90 px-3 py-2 shadow-sm ring-1 ring-black/5 backdrop-blur">
              <span className="block text-[11.5px] font-medium text-muted">{cur.stat.label}</span>
              <span className="text-lg font-semibold leading-none tracking-tight">{cur.stat.value}</span>
            </span>
          )}
        </Link>
        <div className="grid min-h-[6.5rem] gap-1 border-t border-border p-5">
          <Link href={`/skills/${cur.slug}`} className="text-[15px] font-semibold tracking-tight hover:underline hover:underline-offset-4">
            {cur.title}
          </Link>
          <p className="line-clamp-2 text-[13px] leading-snug text-muted">{cur.headline}</p>
        </div>
        <div className="flex gap-1.5 px-5 pb-5" role="tablist" aria-label={t("proof.chooseRun")}>
          {items.map((it, n) => (
            <button
              key={it.slug}
              role="tab"
              aria-selected={n === i}
              aria-label={it.title}
              onClick={() => setI(n)}
              className="relative h-1 flex-1 overflow-hidden rounded-full bg-bg-sunken"
            >
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-fg"
                style={
                  n < i
                    ? { width: "100%" }
                    : n === i
                      ? paused || reduced
                        ? { width: "100%" }
                        : { width: "100%", animation: `reel-progress ${DURATION}ms linear both` }
                      : { width: 0 }
                }
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
