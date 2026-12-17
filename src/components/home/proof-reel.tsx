"use client";
/* eslint-disable @next/next/no-img-element -- pre-sized static proof assets */

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";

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
      <div className="border border-fg bg-bg-elev shadow-[8px_8px_0_0_var(--fg)]">
        <div className="flex items-center justify-between border-b border-fg px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em]">
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 animate-pulse bg-fg" /> Verified runs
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
          <span className="absolute left-3 top-3 border border-fg bg-bg-elev px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em]">{cur.craft}</span>
          {cur.stat && (
            <span className="absolute bottom-3 right-3 border border-fg bg-fg px-2.5 py-1.5 text-bg">
              <span className="block font-mono text-[9px] uppercase tracking-[0.08em] opacity-70">{cur.stat.label}</span>
              <span className="font-display text-lg leading-none">{cur.stat.value}</span>
            </span>
          )}
        </Link>
        <div className="grid min-h-[6.5rem] gap-1 border-t border-fg p-4">
          <Link href={`/skills/${cur.slug}`} className="text-[15px] font-medium tracking-tight hover:underline hover:underline-offset-4">
            {cur.title}
          </Link>
          <p className="line-clamp-2 text-[13px] leading-snug text-muted">{cur.headline}</p>
        </div>
        <div className="flex gap-1 px-4 pb-4" role="tablist" aria-label="Choose a verified run">
          {items.map((it, n) => (
            <button
              key={it.slug}
              role="tab"
              aria-selected={n === i}
              aria-label={it.title}
              onClick={() => setI(n)}
              className="relative h-1 flex-1 overflow-hidden bg-border"
            >
              <span
                className="absolute inset-y-0 left-0 bg-fg"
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
