import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site, PRICE_LABEL, CREATOR_SHARE } from "@/lib/config";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <ProsePage eyebrow="Legal" title="Terms of Service" description="Last updated: December 2026. Template — have it reviewed by a lawyer for your jurisdiction before launch.">
      <h2>1. The service</h2>
      <p>{site.name} is a marketplace where you can buy digital Claude Agent Skills (“Skills”) and, as a creator, publish your own Skills for sale.</p>
      <h2>2. Purchases & license</h2>
      <p>
        Each Skill costs {PRICE_LABEL} in the euro area, with fixed local prices in other currencies shown before checkout (VAT included where applicable). A purchase grants you a personal, non-transferable, perpetual license to use the Skill, including in commercial work. You may modify it for your own use but may not resell, redistribute or publish it.
      </p>
      <h2>3. Refunds</h2>
      <p>
        Digital content is delivered immediately. By purchasing you request immediate access; however, we offer a 14-day refund if a Skill does not work as described — contact support with your order ID.
      </p>
      <h2>4. Creators</h2>
      <p>
        You keep ownership of Skills you publish and grant {site.name} a license to distribute them. You earn {Math.round(CREATOR_SHARE * 100)}% of the net sale price. You must own all rights to your content, must not include malware, secrets or unlawful material, and must not make misleading claims. We may refuse or remove any Skill.
      </p>
      <h2>5. Acceptable use</h2>
      <p>No scraping, credential sharing, abuse of the API, or attempts to bypass payment.</p>
      <h2>6. Disclaimer</h2>
      <p>
        Skills provide instructions for AI models whose output can be wrong. Skills in legal, financial, health or other regulated areas are not professional advice. The service is provided “as is” to the extent permitted by law.
      </p>
      <h2>7. Trademarks</h2>
      <p>Claude is a trademark of Anthropic, PBC. {site.name} is independent and not affiliated with or endorsed by Anthropic.</p>
    </ProsePage>
  );
}
