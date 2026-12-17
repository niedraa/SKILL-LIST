"use client";
/* eslint-disable @next/next/no-img-element -- pre-sized static WebP proof assets */

import { useRef } from "react";

/** Proof image with crop marks; click opens it full-size in a native <dialog>. */
export function ZoomImage({ src, width, height, alt, label }: { src: string; width: number; height: number; alt: string; label: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" onClick={() => dlg.current?.showModal()} className="crop group relative flex w-full cursor-zoom-in justify-center border border-border bg-bg-sunken p-3 md:p-5" aria-label={`Enlarge: ${alt}`}>
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" className="block h-auto max-h-[min(34rem,68vh)] w-auto max-w-full shadow-[0_1px_0_0_var(--border)]" />
        <span className="absolute bottom-3 right-3 border border-fg bg-bg px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          Enlarge ⤢
        </span>
      </button>
      <dialog
        ref={dlg}
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        className="lightbox m-auto max-h-[94vh] max-w-[94vw] border border-fg bg-bg p-0 backdrop:bg-black/70"
        aria-label={label}
      >
        <div className="flex items-center justify-between gap-4 border-b border-fg px-4 py-2">
          <span className="truncate font-mono text-[11px]">{label}</span>
          <button type="button" onClick={() => dlg.current?.close()} className="font-mono text-[11px] underline underline-offset-4" autoFocus>
            Close ✕
          </button>
        </div>
        <img src={src} width={width} height={height} alt={alt} className="block h-auto max-h-[86vh] w-auto max-w-full" />
      </dialog>
    </>
  );
}
