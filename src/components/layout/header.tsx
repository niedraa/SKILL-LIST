"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Hammer, Heart, Library, LogOut, Menu, Search, Settings, Shield, ShoppingBag, User, X } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme";
import { useCommandPalette } from "./command-palette";
import { useCart } from "@/lib/local-store";
import { signOut, useSession } from "@/lib/auth-client";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/skills", label: "Marketplace" },
  { href: "/categories", label: "Categories" },
  { href: "/collections", label: "Collections" },
  { href: "/workshop", label: "Workshop" },
  { href: "/docs", label: "Docs" },
];

/** usePathname() is request data: the static shell renders the header without it, then it streams in. */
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
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const { open } = useCommandPalette();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const [navPath, setNavPath] = useState(pathname);
  if (navPath !== pathname) {
    setNavPath(pathname);
    setMobile(false);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled || mobile ? "border-b border-border bg-bg/75 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center gap-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((n) => {
            const active = !!pathname && (pathname === n.href || pathname.startsWith(n.href + "/"));
            return (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-sm transition",
                  active ? "bg-fg/[0.06] text-fg" : "text-fg-soft hover:text-fg",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <button
            onClick={open}
            className="hidden h-9 items-center gap-2 rounded-full border border-border bg-bg-elev/60 pl-3 pr-2 text-sm text-muted transition hover:border-border-strong hover:text-fg lg:flex"
            aria-label="Search skills"
          >
            <Search className="size-4" />
            <span className="w-40 text-left">Search skills…</span>
            <span className="kbd">⌘K</span>
          </button>
          <button onClick={open} className="grid size-9 place-items-center rounded-full text-fg-soft hover:bg-fg/5 lg:hidden" aria-label="Search skills">
            <Search className="size-[18px]" />
          </button>
          <ThemeToggle />
          <CartButton />
          <UserMenu pathname={pathname} />
          <button
            className="grid size-9 place-items-center rounded-full text-fg-soft hover:bg-fg/5 md:hidden"
            onClick={() => setMobile((m) => !m)}
            aria-expanded={mobile}
            aria-label="Menu"
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {mobile && (
        <nav className="container-page grid gap-1 pb-4 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-xl px-3 py-3 text-base text-fg-soft hover:bg-fg/5 hover:text-fg">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function CartButton() {
  const { items } = useCart();
  const [bump, setBump] = useState(false);
  const prev = useRef(items.length);
  useEffect(() => {
    if (items.length > prev.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 450);
      prev.current = items.length;
      return () => clearTimeout(t);
    }
    prev.current = items.length;
  }, [items.length]);
  return (
    <Link
      href="/cart"
      className={cn("relative grid size-9 place-items-center rounded-full text-fg-soft transition hover:bg-fg/5 hover:text-fg", bump && "scale-110")}
      aria-label={`Cart, ${items.length} item${items.length === 1 ? "" : "s"}`}
      data-testid="cart-button"
    >
      <ShoppingBag className="size-[18px]" />
      {items.length > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid min-w-[18px] place-items-center rounded-full bg-[linear-gradient(135deg,var(--accent-1),var(--accent-3))] px-1 text-[10px] font-semibold leading-[18px] text-white" data-testid="cart-count">
          {items.length}
        </span>
      )}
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

  if (isPending) return <div className="skeleton ml-1 size-9 rounded-full" />;
  if (!data)
    return (
      <Link href="/sign-in" className={buttonClass("primary", "sm", "ml-1 h-9 px-4")}>
        Sign in
      </Link>
    );

  const u = data.user as typeof data.user & { role?: string };
  const initials = u.name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative ml-1" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="grid size-9 place-items-center rounded-full bg-[linear-gradient(135deg,var(--accent-1),var(--accent-2))] text-xs font-semibold text-white ring-2 ring-transparent transition hover:ring-accent-1/30"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account menu"
        data-testid="user-menu"
      >
        {initials || <User className="size-4" />}
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-11 w-60 animate-fade-up rounded-2xl border border-border-strong bg-bg-elev p-1.5 shadow-2xl">
          <div className="px-3 py-2.5">
            <div className="truncate text-sm font-medium">{u.name}</div>
            <div className="truncate text-xs text-muted">{u.email}</div>
          </div>
          <div className="my-1 h-px bg-border" />
          {[
            { href: "/library", label: "My library", icon: Library },
            { href: "/wishlist", label: "Wishlist", icon: Heart },
            { href: "/workshop", label: "Workshop", icon: Hammer },
            { href: "/account", label: "Account & API", icon: Settings },
            ...(u.role === "admin" ? [{ href: "/admin", label: "Admin", icon: Shield }] : []),
          ].map((l) => (
            <Link key={l.href} href={l.href} role="menuitem" className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-fg-soft hover:bg-fg/5 hover:text-fg">
              <l.icon className="size-4" /> {l.label}
            </Link>
          ))}
          <div className="my-1 h-px bg-border" />
          <button
            role="menuitem"
            onClick={async () => {
              await signOut();
              router.push("/");
              router.refresh();
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-fg-soft hover:bg-fg/5 hover:text-fg"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}
