"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Only one preview plays at a time across the page. */
let playing: HTMLVideoElement | null = null;

function quiet() {
  if (typeof window === "undefined") return true;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || !!nav.connection?.saveData;
}

/**
 * Cover image with a 5 s preview loop of the real output. Desktop: plays on hover/focus of the card
 * (`group`). Touch screens: plays while the card is well inside the viewport. The video file is only
 * requested the first time it's needed.
 */
export function PreviewMedia({ poster, video, alt, priority, className }: { poster: string; video?: string; alt: string; priority?: boolean; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    const card = el?.closest(".group") ?? el;
    if (!el || !card || !video || quiet()) return;
    const start = () => {
      setArmed(true);
      const v = ref.current;
      if (!v) return;
      if (playing && playing !== v) playing.pause();
      playing = v;
      v.play().then(() => setVisible(true)).catch(() => {});
    };
    const stop = () => {
      const v = ref.current;
      setVisible(false);
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
      if (playing === v) playing = null;
    };
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (hover) {
      card.addEventListener("pointerenter", start);
      card.addEventListener("pointerleave", stop);
      card.addEventListener("focusin", start);
      card.addEventListener("focusout", stop);
      return () => {
        card.removeEventListener("pointerenter", start);
        card.removeEventListener("pointerleave", stop);
        card.removeEventListener("focusin", start);
        card.removeEventListener("focusout", stop);
      };
    }
    const io = new IntersectionObserver(([e]) => (e.intersectionRatio >= 0.85 ? start() : stop()), { threshold: [0, 0.85] });
    io.observe(el);
    return () => io.disconnect();
  }, [video]);

  // The <video> mounts on first use; start it once it exists.
  useEffect(() => {
    const v = ref.current;
    if (!armed || !v || !v.paused) return;
    if (playing && playing !== v) playing.pause();
    playing = v;
    v.play().then(() => setVisible(true)).catch(() => {});
  }, [armed]);

  return (
    <div ref={wrap} className={cn("relative size-full", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static cover */}
      <img src={poster} width={800} height={500} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" className="size-full object-cover" />
      {video && armed && (
        <video
          ref={ref}
          src={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          className={cn("absolute inset-0 size-full object-cover transition-opacity duration-300", visible ? "opacity-100" : "opacity-0")}
        />
      )}
    </div>
  );
}
