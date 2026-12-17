"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { SceneVariant } from "./scene";

const Scene = dynamic(() => import("./scene"), { ssr: false, loading: () => null });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Renders the 3D scene once the browser is idle; falls back to a soft gradient orb. */
export function LazyScene({ variant = "hero", colors, className }: { variant?: SceneVariant; colors?: string[]; className?: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!hasWebGL() || (navigator.webdriver && !location.search.includes("webgl=1"))) return;
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const id = ric(() => setReady(true));
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id as number) : clearTimeout(id as number));
  }, []);
  const [a, b, c] = colors ?? ["#a78bfa", "#f472b6", "#22d3ee"];
  return (
    <div className={className}>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 size-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl transition-opacity duration-1000"
        style={{ background: `conic-gradient(from 120deg, ${a}, ${b}, ${c}, ${a})`, opacity: ready ? 0.25 : 0.55 }}
        aria-hidden
      />
      {ready && <Scene variant={variant} colors={colors} />}
    </div>
  );
}
