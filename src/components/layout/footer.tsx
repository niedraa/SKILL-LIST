import Link from "next/link";
import { site, PRICE_LABEL } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border">
      <div className="container-page grid gap-10 py-12 text-[13px] md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="font-semibold tracking-[-0.03em]">
            {site.name}
            <span className="text-muted">.</span>
          </div>
          <p className="mt-3 max-w-xs text-muted">Claude Skills, written by specialists. {PRICE_LABEL} each. Yours forever.</p>
        </div>
        <Col title="Catalog" links={[{ href: "/", label: "All skills" }, { href: "/categories", label: "Index" }, { href: "/collections", label: "Collections" }, { href: "/wishlist", label: "Wishlist" }]} />
        <Col title="Make" links={[{ href: "/workshop", label: "Workshop" }, { href: "/docs", label: "Install guide" }, { href: "/faq", label: "FAQ" }, { href: "/api/skills", label: "JSON API" }]} />
        <Col title="Legal" links={[{ href: "/terms", label: "Terms" }, { href: "/privacy", label: "Privacy" }, { href: "/llms.txt", label: "llms.txt" }]} />
      </div>
      <div className="container-page flex flex-col gap-1 border-t border-border py-5 font-mono text-[11px] text-muted md:flex-row md:justify-between">
        <span>© 2026 {site.name}. Independent — not affiliated with Anthropic.</span>
        <span>Claude is a trademark of Anthropic, PBC.</span>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div className="meta">{title}</div>
      <ul className="mt-3 space-y-1.5">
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
