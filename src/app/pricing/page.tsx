import type { Metadata } from "next";
import Link from "next/link";
import { getOfficialSkills } from "@/lib/catalog";
import { PLANS, PRICE_LABEL } from "@/lib/config";
import { AiStrip } from "@/components/ai-logos";
import { SubscribeButton } from "./subscribe-button";

export const metadata: Metadata = {
  title: "Pricing — one skill or All-access",
  description: "Buy any skill for €2.99, or get every skill, every AI export format and the SkillList MCP server for €20/month or €192/year.",
  alternates: { canonical: "/pricing" },
};

const check = (
  <svg viewBox="0 0 12 12" className="mt-[3px] size-3.5 shrink-0 text-emerald-600" aria-hidden>
    <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export default function PricingPage() {
  const count = getOfficialSkills().length;
  const all = [
    `All ${count} official skills — and every new one`,
    "Every update, forever while subscribed",
    "Exports for Claude, ChatGPT, Gemini, Cursor, Copilot & Codex",
    "SkillList MCP server: load skills from any MCP client",
    "Verified proof on every skill",
    "Cancel anytime from your account",
  ];
  return (
    <div className="container-page">
      <section className="mx-auto max-w-3xl pb-10 pt-12 text-center md:pt-16">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-[12.5px] font-medium text-violet-700">New · All-access</span>
        <h1 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.04em]">Every skill, for every AI.</h1>
        <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-muted">Buy the skills you need for {PRICE_LABEL} each, or unlock the whole catalogue with one subscription.</p>
        <AiStrip className="mt-6 justify-center" max={8} />
      </section>

      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3" data-testid="pricing-plans">
        <div className="flex flex-col rounded-2xl border border-border bg-bg-elev p-6">
          <div className="text-[15px] font-semibold">Single skill</div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-[2.4rem] font-semibold tracking-[-0.04em]">{PRICE_LABEL}</span>
            <span className="text-muted">once</span>
          </div>
          <p className="mt-2 text-[13.5px] text-muted">Own one skill forever, with updates.</p>
          <ul className="mt-5 space-y-2 text-[13.5px]">
            {["One skill, yours forever", "All AI export formats", "MCP access to skills you own", "14-day refund"].map((f) => (
              <li key={f} className="flex gap-2">
                {check}
                {f}
              </li>
            ))}
          </ul>
          <Link href="/" className="mt-auto pt-6">
            <span className="flex h-12 items-center justify-center rounded-xl border border-border bg-bg font-medium hover:border-fg">Browse skills</span>
          </Link>
        </div>

        <div className="relative flex flex-col rounded-2xl border-2 border-violet-500 bg-bg-elev p-6 shadow-[0_20px_60px_-25px_rgba(109,40,217,0.55)]">
          <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-0.5 text-[12px] font-semibold text-white">Most popular</span>
          <div className="text-[15px] font-semibold">All-access · Monthly</div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-[2.4rem] font-semibold tracking-[-0.04em]">{PLANS.monthly.label}</span>
            <span className="text-muted">{PLANS.monthly.per}</span>
          </div>
          <p className="mt-2 text-[13.5px] text-muted">Everything, cancel anytime.</p>
          <ul className="mt-5 space-y-2 text-[13.5px]">
            {all.map((f) => (
              <li key={f} className="flex gap-2">
                {check}
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <SubscribeButton plan="monthly">Start monthly — {PLANS.monthly.label}</SubscribeButton>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-border bg-bg-elev p-6">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-semibold">All-access · Yearly</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[12px] font-semibold text-emerald-700">Save 20%</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-[2.4rem] font-semibold tracking-[-0.04em]">{PLANS.yearly.label}</span>
            <span className="text-muted">{PLANS.yearly.per}</span>
          </div>
          <p className="mt-2 text-[13.5px] text-muted">{PLANS.yearly.monthlyEquivalent}/month, billed yearly.</p>
          <ul className="mt-5 space-y-2 text-[13.5px]">
            {all.map((f) => (
              <li key={f} className="flex gap-2">
                {check}
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <SubscribeButton plan="yearly" variant="secondary">
              Start yearly — {PLANS.yearly.label}
            </SubscribeButton>
          </div>
        </div>
      </div>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Questions</h2>
        <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-bg-elev px-5">
          {[
            ["What does All-access include?", `Every official SkillList skill (${count} today, more every month), every export format, and the MCP server that lets Claude Desktop, Claude Code, Cursor or VS Code load skills on demand.`],
            ["Which AIs does it work with?", "Skills are native Agent Skills for Claude, and every skill also exports to ChatGPT (Custom GPT / Projects), Gemini (Gems), Cursor rules, GitHub Copilot prompt files, AGENTS.md for Codex & Gemini CLI, and a universal prompt for any assistant."],
            ["What happens if I cancel?", "You keep access until the end of the period you paid for. Skills you bought individually stay yours forever."],
            ["Are community skills included?", "All-access covers every official skill. Community skills from the Workshop are sold separately so their creators get paid."],
          ].map(([q, a]) => (
            <details key={q} className="faq-item group py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 text-[15px] font-medium">
                {q}
                <span className="text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
