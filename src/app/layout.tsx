import type { Metadata, Viewport } from "next";
import { ArtDefs } from "@/components/art/art-defs";
import { Geist, Inter, IBM_Plex_Mono } from "next/font/google";
import { LocaleScript } from "@/i18n/locale";
import { site } from "@/lib/config";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/layout/providers";
import "./globals.css";

const sans = Inter({ subsets: ["latin", "latin-ext", "cyrillic", "greek", "vietnamese"], variable: "--font-sans-face", display: "swap" });
// Headings: Geist, an open-source grotesk close to Revolut's (licensed) Aeonik Pro; body: Inter, like Revolut.
const display = Geist({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-display-face", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["Claude skills", "Claude Agent Skills", "SKILL.md", "Claude Code skills", "AI skills marketplace", "SEO skills", "Blender AI", "Figma AI"],
  openGraph: { type: "website", siteName: site.name, title: `${site.name} — ${site.tagline}`, description: site.description, url: site.url, images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", site: site.twitter, title: `${site.name} — ${site.tagline}`, description: site.description, images: ["/og.png"] },
  alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <LocaleScript />
      </head>
      <body className="min-h-dvh overflow-x-hidden">
        <ArtDefs />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
