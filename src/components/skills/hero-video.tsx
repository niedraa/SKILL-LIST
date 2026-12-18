"use client";

import { useEffect, useRef, useState } from "react";

/** Product-page preview: autoplays muted (unless reduced motion / data saver), poster first. */
export function HeroVideo({ poster, video, alt }: { poster: string; video: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData) return;
    const t = setTimeout(() => setPlay(true), 0);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (play) void ref.current?.play().catch(() => {});
  }, [play]);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static cover, LCP */}
      <img src={poster} width={800} height={500} alt={alt} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      {play && <video ref={ref} src={video} poster={poster} muted loop playsInline autoPlay aria-hidden className="absolute inset-0 size-full object-cover" />}
    </>
  );
}
