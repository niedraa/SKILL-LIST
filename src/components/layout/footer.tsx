"use client";

import Link from "next/link";
import { categories } from "@/content/categories";
import { site } from "@/lib/config";
import { useLocale } from "@/i18n/locale";
import { LogoMark } from "./logo";
import { LocalePicker } from "./locale-picker";

export function Footer() {
  const { t, price } = useLocale();
  return (
    <footer className="mt-28 border-t border-border bg-bg-elev">
      <div className="container-page grid gap-10 py-14 text-[13px] md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <div className="flex items-center gap-2">
            <LogoMark />
            <span className="text-[15px] font-semibold tracking-[-0.02em]">{site.name}</span>
          </div>
          <p className="mt-4 leading-relaxed text-muted" suppressHydrationWarning>
            {t("footer.blurb", { price: price("skill"), monthly: price("monthly") })}
          </p>
          <LocalePicker className="-ml-2.5 mt-4" up />
        </div>
        <Col title={t("footer.catalogue")} links={[{ href: "/", label: t("footer.allSkills") }, { href: "/?sort=newest", label: t("footer.new") }, { href: "/?sort=popular", label: t("footer.bestSellers") }, { href: "/collections", label: t("nav.collections") }]} />
        <Col title={t("nav.index")} links={categories.slice(0, 6).map((c) => ({ href: `/categories/${c.slug}`, label: t(`cat.${c.slug}`) }))} />
        <Col title={t("footer.makers")} links={[{ href: "/workshop", label: t("nav.workshop") }, { href: "/docs", label: t("footer.install") }, { href: "/faq", label: "FAQ" }, { href: "/api/skills", label: "JSON API" }]} />
        <Col title={t("footer.legal")} links={[{ href: "/pricing", label: t("nav.pricing") }, { href: "/terms", label: t("footer.terms") }, { href: "/privacy", label: t("footer.privacy") }, { href: "/llms.txt", label: "llms.txt" }]} />
      </div>
      <div className="container-page flex flex-col gap-1 border-t border-border py-5 text-[11.5px] text-muted md:flex-row md:justify-between">
        <span>© 2026 {site.name}. {t("footer.disclaimer")}</span>
        <span>{t("footer.trademark")}</span>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <div className="eyebrow pb-3">{title}</div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-fg-soft transition-colors hover:text-fg">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
