import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins";
import { getDb, schema } from "./db";
import { site } from "./config";
import { escapeHtml, layout, sendEmail } from "./email";

function adminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

function secret() {
  const s = process.env.BETTER_AUTH_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("BETTER_AUTH_SECRET must be set in production");
  }
  return "dev-only-insecure-secret-change-me-0123456789abcdef";
}

async function createAuth() {
  const db = await getDb();
  const socialProviders: Record<string, { clientId: string; clientSecret: string }> = {};
  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET)
    socialProviders.github = { clientId: process.env.GITHUB_CLIENT_ID, clientSecret: process.env.GITHUB_CLIENT_SECRET };
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET)
    socialProviders.google = { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET };

  return betterAuth({
    appName: site.name,
    baseURL: process.env.BETTER_AUTH_URL ?? site.url,
    // The site answers on its own domain and on the Workers preview host.
    trustedOrigins: [site.url, "https://www.yodaskills.com", "https://skill-list.penra-contact.workers.dev"],
    secret: secret(),
    database: drizzleAdapter(db, { provider: "pg", schema }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      autoSignIn: true,
      sendResetPassword: async ({ user, url }) => {
        await sendEmail({
          to: user.email,
          subject: `Reset your ${site.name} password`,
          text: `Reset your password: ${url}\nThis link expires in 1 hour. If you didn't ask for it, ignore this email.`,
          html: layout(
            "Reset your password",
            `<p style="color:#b4b4c4">Hi ${escapeHtml(user.name)}, click below to choose a new password. The link expires in 1 hour.</p>
             <a href="${url}" style="display:inline-block;margin-top:12px;background:#fff;color:#0b0b10;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:600">Reset password</a>`,
          ),
        });
      },
    },
    socialProviders,
    // Google verifies emails, so a Google sign-in joins an existing email/password account with the same address.
    account: { accountLinking: { enabled: true, trustedProviders: ["google", "github"] } },
    user: {
      additionalFields: {
        role: { type: "string", required: false, defaultValue: "user", input: false },
        bio: { type: "string", required: false },
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
      cookieCache: { enabled: true, maxAge: 60 * 5 },
    },
    rateLimit: { enabled: process.env.NODE_ENV === "production" && process.env.DISABLE_RATE_LIMIT !== "true", window: 60, max: 100 },
    databaseHooks: {
      user: {
        create: {
          before: async (u) => ({
            data: { ...u, role: adminEmails().includes(u.email.toLowerCase()) ? "admin" : "user" },
          }),
        },
      },
    },
    plugins: [
      // Passwordless sign-in by email link: how guest buyers come back to their library.
      magicLink({
        expiresIn: 15 * 60,
        sendMagicLink: async ({ email, url }) => {
          // Links are created one call at a time, so waiters for an email are served in order.
          const take = captured.get(email.toLowerCase())?.shift();
          if (take) {
            take(url);
            return;
          }
          await sendEmail({
            to: email,
            subject: `Your ${site.name} sign-in link`,
            text: `Sign in to ${site.name}: ${url}\nThe link works once and expires in 15 minutes. If you didn't ask for it, ignore this email.`,
            html: layout(
              "Sign in to your library",
              `<p style="color:#b4b4c4">Click below to sign in. The link works once and expires in 15 minutes.</p>
               <a href="${url}" style="display:inline-block;margin-top:12px;background:#fff;color:#0b0b10;padding:12px 18px;border-radius:999px;text-decoration:none;font-weight:600">Sign in</a>`,
            ),
          });
        },
      }),
      nextCookies(),
    ],
  });
}

export type Auth = Awaited<ReturnType<typeof createAuth>>;

/**
 * Emails whose next magic link is handed back to the caller instead of being emailed. On globalThis:
 * pages and the auth route are separate bundles, each with its own copy of this module.
 */
type Waiter = (url: string) => void;
const captured: Map<string, Waiter[]> = ((globalThis as { __yodaMagicCapture?: Map<string, Waiter[]> }).__yodaMagicCapture ??= new Map());

/**
 * A one-time sign-in URL for `email`, without sending an email. Only for a browser that has just proven
 * it owns the checkout of a freshly created account (see lib/guest.ts).
 */
export async function signInUrlFor(email: string, callbackURL: string): Promise<string | null> {
  const key = email.toLowerCase();
  // Better Auth may deliver the link after the call returns, so wait for it (briefly).
  let waiter!: Waiter;
  const got = new Promise<string | null>((resolve) => {
    waiter = resolve;
    setTimeout(() => resolve(null), 5000);
  });
  captured.set(key, [...(captured.get(key) ?? []), waiter]);
  try {
    await (await getAuth()).api.signInMagicLink({ body: { email, callbackURL }, headers: await headers() });
    return await got;
  } finally {
    const rest = (captured.get(key) ?? []).filter((w) => w !== waiter);
    if (rest.length) captured.set(key, rest);
    else captured.delete(key);
  }
}

declare global {
  var __skilllistAuth: Promise<Auth> | undefined;
}

export function getAuth(): Promise<Auth> {
  globalThis.__skilllistAuth ??= createAuth().catch((e) => {
    globalThis.__skilllistAuth = undefined;
    throw e;
  });
  return globalThis.__skilllistAuth;
}

export type SessionUser = { id: string; name: string; email: string; image: string | null; role: string };

/** Current user for this request (deduplicated per render). */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const h = await headers(); // outside the try: Next uses this throw to mark the route dynamic
  let s: Awaited<ReturnType<Awaited<ReturnType<typeof getAuth>>["api"]["getSession"]>>;
  try {
    s = await (await getAuth()).api.getSession({ headers: h });
  } catch (e) {
    // Database or auth misconfigured/unreachable: treat the visitor as signed out (safe default —
    // protected pages redirect to sign-in) instead of crashing every page that shows the header.
    console.error("[auth] session lookup failed:", e instanceof Error ? e.message : e);
    return null;
  }
  if (!s) return null;
  const u = s.user as typeof s.user & { role?: string };
  return { id: u.id, name: u.name, email: u.email, image: u.image ?? null, role: u.role ?? "user" };
});

export async function requireUser(): Promise<SessionUser> {
  const u = await getCurrentUser();
  if (!u) {
    const { redirect } = await import("next/navigation");
    redirect("/sign-in");
  }
  return u as SessionUser;
}

export function isAdmin(u: SessionUser | null) {
  return !!u && (u.role === "admin" || adminEmails().includes(u.email.toLowerCase()));
}
