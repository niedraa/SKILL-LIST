import Link from "next/link";
import { categories } from "@/content/categories";
import { site, PRICE_LABEL } from "@/lib/config";
import { LogoMark } from "./logo";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5 font-semibold">
            <LogoMark /> {site.name}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The workshop for Claude Skills. Expert-built, battle-tested instructions that turn Claude into a specialist — {PRICE_LABEL} each, yours forever.
          </p>
        </div>
        <FooterCol
          title="Marketplace"
          links={[
            { href: "/skills", label: "All skills" },
            { href: "/skills?sort=newest", label: "New releases" },
            { href: "/skills?sort=popular", label: "Best sellers" },
            { href: "/collections", label: "Collections" },
            { href: "/wishlist", label: "Wishlist" },
          ]}
        />
        <FooterCol title="Top categories" links={categories.slice(0, 6).map((c) => ({ href: `/categories/${c.slug}`, label: c.name }))} />
        <FooterCol
          title="Company"
          links={[
            { href: "/workshop", label: "Sell your skills" },
            { href: "/docs", label: "Install guide" },
            { href: "/faq", label: "FAQ" },
            { href: "/terms", label: "Terms" },
            { href: "/privacy", label: "Privacy" },
          ]}
        />
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <span>© 2026 {site.name}. Independent marketplace — not affiliated with Anthropic.</span>
          <span>Claude is a trademark of Anthropic, PBC. Prices include VAT where applicable.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="text-xs font-medium uppercase tracking-wider text-muted">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-fg-soft transition hover:text-fg">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
