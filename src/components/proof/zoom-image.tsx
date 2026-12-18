"use client";
/* eslint-disable @next/next/no-img-element -- pre-sized static WebP proof assets */

import { useRef } from "react";
import { useLocale } from "@/i18n/locale";

/** Proof image with crop marks; click opens it full-size in a native <dialog>. */
export function ZoomImage({ src, width, height, alt, label }: { src: string; width: number; height: number; alt: string; label: string }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const { t } = useLocale();
  return (
    <>
      <button type="button" onClick={() => dlg.current?.showModal()} className="group relative flex w-full cursor-zoom-in justify-center rounded-2xl bg-bg-sunken p-3 md:p-6" aria-label={t("proof.enlargeAria", { alt })}>
        <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" className="block h-auto max-h-[min(34rem,68vh)] w-auto max-w-full rounded-lg shadow-sm" />
        <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[12px] font-medium shadow-sm ring-1 ring-black/5 backdrop-blur opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          {t("proof.enlarge")} ⤢
        </span>
      </button>
      <dialog
        ref={dlg}
        onClick={(e) => e.target === dlg.current && dlg.current?.close()}
        className="lightbox m-auto max-h-[94vh] max-w-[94vw] overflow-hidden rounded-2xl bg-bg-elev p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        aria-label={label}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5">
          <span className="truncate text-[12.5px] font-medium">{label}</span>
          <button type="button" onClick={() => dlg.current?.close()} className="rounded-full bg-bg-sunken px-3 py-1 text-[12px] font-medium hover:bg-border" autoFocus>
            {t("proof.close")} ✕
          </button>
        </div>
        <img src={src} width={width} height={height} alt={alt} className="block h-auto max-h-[86vh] w-auto max-w-full" />
      </dialog>
    </>
  );
}
