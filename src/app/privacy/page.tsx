import type { Metadata } from "next";
import { ProsePage } from "@/components/prose-page";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <ProsePage eyebrow="Legal" title="Privacy Policy" description="Last updated: December 2026. Template — have it reviewed for GDPR compliance before launch.">
      <h2>What we collect</h2>
      <ul>
        <li>Account data: name, email, hashed password or OAuth identifier.</li>
        <li>Purchase data: orders, items and payment status. Card details are handled by Stripe and never touch our servers.</li>
        <li>Usage data: downloads and reviews you post. Your cart and wishlist are stored only in your browser.</li>
      </ul>
      <h2>Why</h2>
      <p>To provide the service (contract), process payments and keep accounting records (legal obligation), and prevent fraud and abuse (legitimate interest).</p>
      <h2>Processors</h2>
      <p>Hosting and database provider, Stripe (payments), Resend (transactional email). Data may be processed outside the EU under Standard Contractual Clauses.</p>
      <h2>Cookies</h2>
      <p>We only use strictly necessary cookies (session authentication). No advertising or tracking cookies.</p>
      <h2>Retention</h2>
      <p>Account data until you delete your account; invoices as required by tax law.</p>
      <h2>Your rights</h2>
      <p>Access, rectification, erasure, portability, objection and complaint to your supervisory authority. Contact: privacy@{new URL(site.url).hostname}.</p>
    </ProsePage>
  );
}
