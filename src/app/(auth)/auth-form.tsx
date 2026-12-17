"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { safeNext } from "@/lib/safe-next";
import { invalidateOwned } from "@/lib/client-data";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}
function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6.1S8.7 5.7 12 5.7c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.2 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z" />
    </svg>
  );
}

export function AuthForm({ mode, providers }: { mode: "sign-in" | "sign-up"; providers: string[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")).trim();
    const password = String(f.get("password"));
    const res =
      mode === "sign-up"
        ? await authClient.signUp.email({ email, password, name: String(f.get("name")).trim() || email.split("@")[0] })
        : await authClient.signIn.email({ email, password });
    setLoading(false);
    if (res.error) {
      setError(res.error.message ?? "Something went wrong");
      return;
    }
    invalidateOwned();
    toast.success(mode === "sign-up" ? "Welcome to SkillList!" : "Welcome back!");
    router.push(next);
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">{mode === "sign-in" ? "Welcome back" : "Create your account"}</h1>
      <p className="mt-2 text-sm text-muted">{mode === "sign-in" ? "Sign in to access your skills library." : "Free forever. Buy skills only when you need them."}</p>

      {providers.length > 0 && (
        <>
          <div className="mt-8 grid gap-2">
            {providers.includes("github") && (
              <Button variant="secondary" size="lg" onClick={() => authClient.signIn.social({ provider: "github", callbackURL: next })}>
                <GithubIcon /> Continue with GitHub
              </Button>
            )}
            {providers.includes("google") && (
              <Button variant="secondary" size="lg" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: next })}>
                <GoogleIcon /> Continue with Google
              </Button>
            )}
          </div>
          <div className="my-6 flex items-center gap-3 text-xs text-muted">
            <span className="h-px flex-1 bg-border" /> or with email <span className="h-px flex-1 bg-border" />
          </div>
        </>
      )}

      <form onSubmit={onSubmit} className={providers.length ? "space-y-4" : "mt-8 space-y-4"} noValidate={false}>
        {mode === "sign-up" && (
          <div>
            <Label htmlFor={`${id}-name`}>Name</Label>
            <Input id={`${id}-name`} name="name" autoComplete="name" required maxLength={80} placeholder="Ada Lovelace" />
          </div>
        )}
        <div>
          <Label htmlFor={`${id}-email`}>Email</Label>
          <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </div>
        <div>
          <Label
            htmlFor={`${id}-password`}
            hint={
              mode === "sign-in" ? (
                <Link href="/forgot-password" className="hover:text-fg">
                  Forgot?
                </Link>
              ) : (
                "8+ characters"
              )
            }
          >
            Password
          </Label>
          <Input id={`${id}-password`} name="password" type="password" autoComplete={mode === "sign-in" ? "current-password" : "new-password"} required minLength={8} maxLength={128} />
        </div>
        {error && (
          <p className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" loading={loading} data-testid="auth-submit">
          {mode === "sign-in" ? "Sign in" : "Create account"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        {mode === "sign-in" ? "New here? " : "Already have an account? "}
        <Link href={`/${mode === "sign-in" ? "sign-up" : "sign-in"}${params.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-medium text-fg hover:underline">
          {mode === "sign-in" ? "Create an account" : "Sign in"}
        </Link>
      </p>
      {mode === "sign-up" && (
        <p className="mt-4 text-center text-xs text-muted">
          By continuing you agree to our{" "}
          <Link href="/terms" className="underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      )}
    </div>
  );
}
