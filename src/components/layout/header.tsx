"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { useCommandPalette } from "./command-palette";
import { useCart } from "@/lib/local-store";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/locale";
import { LocalePicker } from "./locale-picker";

const nav = [
  { href: "/", label: "nav.catalogue", match: (p: string) => p === "/" || p.startsWith("/skills") },
  { href: "/categories", label: "nav.index", match: (p: string) => p.startsWith("/categories") },
  { href: "/collections", label: "nav.collections", match: (p: string) => p.startsWith("/collections") },
  { href: "/workshop", label: "nav.workshop", match: (p: string) => p.startsWith("/workshop") },
  { href: "/docs", label: "nav.docs", match: (p: string) => p.startsWith("/docs") },
  { href: "/pricing", label: "nav.pricing", match: (p: string) => p.startsWith("/pricing") },
];

/** usePathname() is request data: the static shell renders without it, then it streams in. */
export function Header() {
  return (
    <Suspense fallback={<HeaderInner pathname="" />}>
      <HeaderWithPath />
    </Suspense>
  );
}

function HeaderWithPath() {
  return <HeaderInner pathname={usePathname()} />;
}

function HeaderInner({ pathname }: { pathname: string }) {
  const [mobile, setMobile] = useState(false);
  const { open } = useCommandPalette();
  const { t, price } = useLocale();
  const [navPath, setNavPath] = useState(pathname);
  if (navPath !== pathname) {
    setNavPath(pathname);
    setMobile(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-bg/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="container-page flex h-14 items-center gap-4 text-[13.5px] md:gap-8">
        <Logo />
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={cn("transition-colors", pathname && n.match(pathname) ? "text-fg" : "text-muted hover:text-fg")}>
              {t(n.label)}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 whitespace-nowrap sm:gap-3">
          <button onClick={open} className="hidden h-8 w-48 items-center justify-between rounded-full border border-border bg-bg-elev px-3.5 text-muted transition-colors hover:border-fg/30 hover:text-fg lg:flex" aria-label={t("header.searchSkills")}>
            {t("header.search")} <span className="kbd">⌘K</span>
          </button>
          <button onClick={open} className="hidden text-muted hover:text-fg sm:block lg:hidden" aria-label={t("header.searchSkills")}>
            {t("header.search")}
          </button>
          <LocalePicker className="hidden sm:block" />
          <CartLink />
          <UserMenu pathname={pathname} />
          <Link href="/pricing" className="hidden h-8 items-center rounded-full bg-fg px-4 text-[13px] font-medium text-bg transition-opacity hover:opacity-85 xl:inline-flex" data-testid="header-all-access" suppressHydrationWarning>
            {t("header.allAccess", { price: price("monthly") })}
          </Link>
          <button className="text-muted hover:text-fg md:hidden" onClick={() => setMobile((m) => !m)} aria-expanded={mobile} aria-label={t("header.menu")}>
            {mobile ? t("header.close") : t("header.menu")}
          </button>
        </div>
      </div>
      {mobile && (
        <nav className="container-page grid border-t border-border py-2 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="border-b border-border py-3 text-base tracking-tight last:border-0">
              {t(n.label)}
            </Link>
          ))}
          <button onClick={open} className="py-3 text-left text-base tracking-tight">
            {t("header.search")}
          </button>
          <div className="py-2">
            <LocalePicker />
          </div>
        </nav>
      )}
    </header>
  );
}

function CartLink() {
  const { items } = useCart();
  const { t } = useLocale();
  return (
    <Link href="/cart" className="inline-flex h-8 items-center gap-1.5 rounded-full px-2 tabular-nums text-fg hover:bg-bg-sunken" aria-label={t("header.cartAria", { n: items.length })} data-testid="cart-button">
      {t("header.cart")}
      <span data-testid={items.length ? "cart-count" : undefined} className={cn("grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-semibold", items.length ? "bg-fg text-bg" : "bg-bg-sunken text-muted")}>
        {items.length}
      </span>
    </Link>
  );
}

function UserMenu({ pathname }: { pathname: string }) {
  const { data, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { t } = useLocale();
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const on = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", on);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", on);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  if (isPending) return <span className="w-12 text-muted">·</span>;
  if (!data)
    return (
      <Link href="/sign-in" className="flex h-8 items-center rounded-full px-2 text-fg hover:bg-bg-sunken">
        {t("header.signIn")}
      </Link>
    );

  const u = data.user as typeof data.user & { role?: string };
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="max-w-32 truncate text-fg" aria-haspopup="menu" aria-expanded={open} aria-label={t("header.accountMenu")} data-testid="user-menu">
        {u.name.split(/\s+/)[0]} <span className="text-muted">↓</span>
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-9 w-56 animate-fade-up overflow-hidden rounded-2xl border border-border bg-bg-elev p-1 text-[13px] shadow-xl">
          <div className="border-b border-border px-3 py-2.5">
            <div className="truncate font-medium">{u.name}</div>
            <div className="truncate text-xs text-muted">{u.email}</div>
          </div>
          {[
            { href: "/library", label: t("header.library") },
            { href: "/wishlist", label: t("header.wishlist") },
            { href: "/workshop", label: t("nav.workshop") },
            { href: "/account", label: t("header.account") },
            ...(u.role === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
          ].map((l) => (
            <Link key={l.href} href={l.href} role="menuitem" className="block rounded-lg px-3 py-2 hover:bg-bg-sunken">
              {l.label}
            </Link>
          ))}
          <button
            role="menuitem"
            onClick={async () => {
              await signOut();
              router.push("/");
              router.refresh();
            }}
            className="block w-full rounded-lg px-3 py-2 text-left text-muted hover:bg-bg-sunken hover:text-fg"
          >
            {t("header.signOut")}
          </button>
        </div>
      )}
    </div>
  );
}
