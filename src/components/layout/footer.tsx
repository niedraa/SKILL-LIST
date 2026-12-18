import Link from "next/link";
import { categories } from "@/content/categories";
import { site, PRICE_LABEL } from "@/lib/config";
import { LogoMark } from "./logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-fg">
      <div className="container-page grid gap-10 py-10 text-[12.5px] md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <LogoMark />
          <p className="mt-4 leading-relaxed text-muted">A catalogue of Claude Skills written by specialists. One flat price — {PRICE_LABEL}. Yours forever, updates included.</p>
          <p className="meta mt-4">Vol. 01 · Winter 2026</p>
        </div>
        <Col title="Catalogue" links={[{ href: "/", label: "All skills" }, { href: "/?sort=newest", label: "New this month" }, { href: "/?sort=popular", label: "Best sellers" }, { href: "/collections", label: "Collections" }]} />
        <Col title="Index" links={categories.slice(0, 6).map((c) => ({ href: `/categories/${c.slug}`, label: c.name }))} />
        <Col title="Makers" links={[{ href: "/workshop", label: "Workshop" }, { href: "/docs", label: "Install guide" }, { href: "/faq", label: "FAQ" }, { href: "/api/skills", label: "JSON API" }]} />
        <Col title="Legal" links={[{ href: "/pricing", label: "Pricing" }, { href: "/terms", label: "Terms" }, { href: "/privacy", label: "Privacy" }, { href: "/llms.txt", label: "llms.txt" }]} />
      </div>
      <div className="container-page overflow-hidden">
        <div className="font-display select-none whitespace-nowrap text-[clamp(3.5rem,14.6vw,15.5rem)] uppercase leading-[0.78] tracking-[-0.02em]" aria-hidden>
          Skill<span className="text-muted">/</span>List
        </div>
      </div>
      <div className="container-page flex flex-col gap-1 border-t border-border py-4 font-mono text-[10.5px] text-muted md:flex-row md:justify-between">
        <span>© 2026 {site.name}. Independent — not affiliated with Anthropic, OpenAI, Google, GitHub, Cursor, Mistral or any AI vendor. Logos identify compatibility only and belong to their owners.</span>
        <span>Claude is a trademark of Anthropic, PBC.</span>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div className="meta border-b border-border pb-2">{title}</div>
      <ul className="mt-2.5 space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-fg-soft hover:text-fg hover:underline hover:underline-offset-4">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
