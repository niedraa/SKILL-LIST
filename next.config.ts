import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self' https://checkout.stripe.com",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]),
];

const nextConfig: NextConfig = {
  // Classic caching model (ISR + unstable_cache): fully supported by OpenNext on Cloudflare Workers,
  // where Cache Components / PPR are not supported yet.
  cacheComponents: false,
  reactStrictMode: true,
  poweredByHeader: false,
  // Self-contained server bundle for Docker / VPS (Vercel ignores this).
  ...(process.env.BUILD_STANDALONE === "true" ? { output: "standalone" as const } : {}),
  serverExternalPackages: ["@electric-sql/pglite", "@neondatabase/serverless", "ws", "postgres"],
  outputFileTracingIncludes: { "/**": ["./drizzle/**/*", "./public/_skill-content/**/*"] },
  experimental: { optimizePackageImports: ["lucide-react", "@react-three/drei"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // The catalog is the home page; keep old /skills?… links working (query string is preserved).
    return [
      { source: "/skills", destination: "/", permanent: true },
      // Paid SKILL.md content lives in public/_skill-content for server-side reads only — never serve it.
      { source: "/_skill-content/:path*", destination: "/", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
