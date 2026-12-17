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
    toast(mode === "sign-up" ? "Welcome to SkillList!" : "Welcome back!");
    router.push(next);
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-[1.6rem] font-semibold tracking-[-0.03em]">{mode === "sign-in" ? "Welcome back" : "Create your account"}</h1>
      <p className="mt-2 text-sm text-muted">{mode === "sign-in" ? "Sign in to access your skills library." : "Free forever. Buy skills only when you need them."}</p>

      {providers.length > 0 && (
        <>
          <div className="mt-8 grid gap-2">
            {providers.includes("github") && (
              <Button variant="secondary" size="lg" onClick={() => authClient.signIn.social({ provider: "github", callbackURL: next })}>
                Continue with GitHub
              </Button>
            )}
            {providers.includes("google") && (
              <Button variant="secondary" size="lg" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: next })}>
                Continue with Google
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
          <p className="rounded-xl border border-border bg-bg-sunken px-3 py-2 text-sm" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" loading={loading} data-testid="auth-submit">
          {mode === "sign-in" ? "Sign in" : "Create account"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        {mode === "sign-in" ? "New here? " : "Already have an account? "}
        <Link href={`/${mode === "sign-in" ? "sign-up" : "sign-in"}${params.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`} className="text-fg underline underline-offset-4">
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
