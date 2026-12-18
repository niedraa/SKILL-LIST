import type { Metadata } from "next";
import { faqItems } from "@/content/faq";
import { T } from "@/i18n/locale";

export const metadata: Metadata = { title: "FAQ", description: "Answers about Claude Skills, pricing, refunds, the Workshop and installation.", alternates: { canonical: "/faq" } };

export default function FaqPage() {
  return (
    <div className="container-page max-w-3xl pb-24">
      <header className="flex flex-col items-center pb-10 pt-14 text-center md:pt-20">
        <span className="eyebrow">
          <T k="docs.faqEyebrow" />
        </span>
        <h1 className="mt-4 text-[clamp(2rem,4.4vw,3rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
          <T k="docs.faqTitle" />
        </h1>
      </header>
      <div className="card-soft divide-y divide-border px-6 md:px-8">
        {faqItems.map((it) => (
          <details key={it.q} className="faq-item group py-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-medium tracking-[-0.01em]">
              {it.q}
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg-sunken text-muted transition-transform duration-300 group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <div className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">{it.a}</div>
          </details>
        ))}
      </div>
    </div>
  );
}
