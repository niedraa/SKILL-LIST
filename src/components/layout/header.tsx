"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Logo } from "./logo";
import { useCommandPalette } from "./command-palette";
import { useCart } from "@/lib/local-store";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Catalogue", match: (p: string) => p === "/" || p.startsWith("/skills") },
  { href: "/categories", label: "Index", match: (p: string) => p.startsWith("/categories") },
  { href: "/collections", label: "Collections", match: (p: string) => p.startsWith("/collections") },
  { href: "/workshop", label: "Workshop", match: (p: string) => p.startsWith("/workshop") },
  { href: "/docs", label: "Docs", match: (p: string) => p.startsWith("/docs") },
  { href: "/pricing", label: "Pricing", match: (p: string) => p.startsWith("/pricing") },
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
  const [navPath, setNavPath] = useState(pathname);
  if (navPath !== pathname) {
    setNavPath(pathname);
    setMobile(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg">
      <div className="container-page flex h-12 items-center gap-4 text-[12.5px] md:gap-7">
        <Logo />
        <nav className="hidden items-center gap-5 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={cn("transition-colors", pathname && n.match(pathname) ? "text-fg underline decoration-1 underline-offset-[5px]" : "text-muted hover:text-fg")}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 whitespace-nowrap sm:gap-4">
          <Link href="/pricing" className="hidden rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3 py-1 text-[12px] font-semibold text-white shadow-sm hover:opacity-90 xl:inline-flex" data-testid="header-all-access">
            All-access €20/mo
          </Link>
          <button onClick={open} className="hidden h-7 w-56 items-center justify-between border border-border bg-bg-elev px-2.5 text-muted transition-colors hover:border-fg hover:text-fg lg:flex" aria-label="Search skills">
            Search skills <span className="kbd">⌘K</span>
          </button>
          <button onClick={open} className="hidden text-muted hover:text-fg sm:block lg:hidden" aria-label="Search skills">
            Search
          </button>
          <span className="hidden sm:inline">
          </span>
          <CartLink />
          <UserMenu pathname={pathname} />
          <button className="text-muted hover:text-fg md:hidden" onClick={() => setMobile((m) => !m)} aria-expanded={mobile} aria-label="Menu">
            {mobile ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {mobile && (
        <nav className="container-page grid border-t border-border py-2 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="border-b border-border py-3 text-base tracking-tight last:border-0">
              {n.label}
            </Link>
          ))}
          <button onClick={open} className="py-3 text-left text-base tracking-tight">
            Search
          </button>
          <div className="py-3 text-sm">
          </div>
        </nav>
      )}
    </header>
  );
}

function CartLink() {
  const { items } = useCart();
  return (
    <Link href="/cart" className="tabular-nums text-fg" aria-label={`Cart, ${items.length} item${items.length === 1 ? "" : "s"}`} data-testid="cart-button">
      Cart <span className="text-muted">(</span>
      <span data-testid={items.length ? "cart-count" : undefined}>{items.length}</span>
      <span className="text-muted">)</span>
    </Link>
  );
}

function UserMenu({ pathname }: { pathname: string }) {
  const { data, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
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
      <Link href="/sign-in" className="flex h-7 items-center bg-fg px-3 text-bg transition-opacity hover:opacity-80">
        Sign in
      </Link>
    );

  const u = data.user as typeof data.user & { role?: string };
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="max-w-32 truncate text-fg" aria-haspopup="menu" aria-expanded={open} aria-label="Account menu" data-testid="user-menu">
        {u.name.split(/\s+/)[0]} <span className="text-muted">↓</span>
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-8 w-56 animate-fade-up border border-fg bg-bg-elev text-[13px]">
          <div className="border-b border-border px-4 py-3">
            <div className="truncate font-medium">{u.name}</div>
            <div className="truncate text-xs text-muted">{u.email}</div>
          </div>
          {[
            { href: "/library", label: "Library" },
            { href: "/wishlist", label: "Wishlist" },
            { href: "/workshop", label: "Workshop" },
            { href: "/account", label: "Account & API" },
            ...(u.role === "admin" ? [{ href: "/admin", label: "Admin" }] : []),
          ].map((l) => (
            <Link key={l.href} href={l.href} role="menuitem" className="block px-4 py-2 hover:bg-fg hover:text-bg">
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
            className="block w-full border-t border-border px-4 py-2 text-left hover:bg-fg hover:text-bg"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
