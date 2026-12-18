import type { Metadata } from "next";
import { getOfficialSkills } from "@/lib/catalog";
import { AiStrip } from "@/components/ai-logos";
import { T } from "@/i18n/locale";
import { PricingPlans } from "./pricing-plans";

export const metadata: Metadata = {
  title: "Pricing — one skill or All-access",
  description: "Buy any skill from €2.99, or get every skill, every AI export format and the Yoda Skills MCP server for €9.99/month or €89.99/year. Prices in your currency.",
  alternates: { canonical: "/pricing" },
};

const FAQ = ["include", "ais", "cancel", "community", "currency"] as const;

export default function PricingPage() {
  const count = getOfficialSkills().length;
  return (
    <div className="container-page">
      <section className="mx-auto flex max-w-3xl flex-col items-center pb-12 pt-14 text-center md:pb-16 md:pt-20">
        <span className="eyebrow">
          <T k="pricing.eyebrow" />
        </span>
        <h1 className="mt-4 text-[clamp(2.3rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          <T k="pricing.title" />
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
          <T k="pricing.lead" />
        </p>
        <AiStrip className="mt-8 justify-center" max={8} />
      </section>

      <PricingPlans count={count} />

      <section className="mx-auto mt-24 max-w-3xl">
        <div className="text-center">
          <span className="eyebrow">
            <T k="pricing.faqEyebrow" />
          </span>
          <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.035em]">
            <T k="pricing.faqTitle" />
          </h2>
        </div>
        <div className="card-soft mt-8 divide-y divide-border px-6 md:px-8">
          {FAQ.map((id) => (
            <details key={id} className="faq-item group py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-medium tracking-[-0.01em]">
                <T k={`pricing.faq.${id}Q`} />
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-bg-sunken text-muted transition-transform duration-300 group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted">
                <T k={`pricing.faq.${id}A`} vars={{ count }} />
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
