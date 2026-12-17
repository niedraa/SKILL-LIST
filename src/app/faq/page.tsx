import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Faq } from "@/components/home/faq";
import { faqItems } from "@/content/faq";

export const metadata: Metadata = { title: "FAQ", description: "Answers about Claude Skills, pricing, refunds, the Workshop and installation.", alternates: { canonical: "/faq" } };

export default function FaqPage() {
  return (
    <div className="container-page max-w-3xl">
      <PageHeader eyebrow="FAQ" title="Frequently asked questions" />
      <Faq items={faqItems} />
    </div>
  );
}
