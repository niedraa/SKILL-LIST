import Link from "next/link";
import { T } from "@/i18n/locale";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div className="flex flex-col items-center">
        <span className="eyebrow">
          <T k="errors.notFoundEyebrow" />
        </span>
        <h1 className="mt-4 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          <T k="errors.notFoundTitle" />
        </h1>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
          <T k="errors.notFoundBody" />
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex h-11 items-center rounded-full bg-fg px-6 text-[14.5px] font-medium text-bg transition-opacity hover:opacity-85">
            <T k="errors.browse" />
          </Link>
          <Link
            href="/workshop/new"
            className="inline-flex h-11 items-center rounded-full border border-border bg-bg-elev px-6 text-[14.5px] font-medium shadow-sm transition-colors hover:border-fg/25"
          >
            <T k="errors.build" />
          </Link>
        </div>
      </div>
    </div>
  );
}
