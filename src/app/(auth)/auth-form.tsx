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
import { useLocale } from "@/i18n/locale";

export function AuthForm({ mode, providers }: { mode: "sign-in" | "sign-up"; providers: string[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  const { t } = useLocale();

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
      setError(res.error.message ?? t("auth.genericError"));
      return;
    }
    invalidateOwned();
    toast(mode === "sign-up" ? t("auth.welcomeNew") : t("auth.welcomeBackToast"));
    router.push(next);
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-[1.75rem] font-semibold tracking-[-0.035em]">{mode === "sign-in" ? t("auth.signInTitle") : t("auth.signUpTitle")}</h1>
      <p className="mt-2 text-[14px] text-muted">{mode === "sign-in" ? t("auth.signInLead") : t("auth.signUpLead")}</p>

      {providers.length > 0 && (
        <>
          <div className="mt-8 grid gap-2">
            {providers.includes("github") && (
              <Button variant="secondary" size="lg" onClick={() => authClient.signIn.social({ provider: "github", callbackURL: next })}>
                {t("auth.github")}
              </Button>
            )}
            {providers.includes("google") && (
              <Button variant="secondary" size="lg" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: next })}>
                {t("auth.google")}
              </Button>
            )}
          </div>
          <div className="my-6 flex items-center gap-3 text-xs text-muted">
            <span className="h-px flex-1 bg-border" /> {t("auth.orEmail")} <span className="h-px flex-1 bg-border" />
          </div>
        </>
      )}

      <form onSubmit={onSubmit} className={providers.length ? "space-y-4" : "mt-8 space-y-4"} noValidate={false}>
        {mode === "sign-up" && (
          <div>
            <Label htmlFor={`${id}-name`}>{t("auth.name")}</Label>
            <Input id={`${id}-name`} name="name" autoComplete="name" required maxLength={80} placeholder="Ada Lovelace" />
          </div>
        )}
        <div>
          <Label htmlFor={`${id}-email`}>{t("auth.email")}</Label>
          <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </div>
        <div>
          <Label
            htmlFor={`${id}-password`}
            hint={
              mode === "sign-in" ? (
                <Link href="/forgot-password" className="hover:text-fg">
                  {t("auth.forgot")}
                </Link>
              ) : (
                t("auth.minChars")
              )
            }
          >
            {t("auth.password")}
          </Label>
          <Input id={`${id}-password`} name="password" type="password" autoComplete={mode === "sign-in" ? "current-password" : "new-password"} required minLength={8} maxLength={128} />
        </div>
        {error && (
          <p className="rounded-xl border border-border bg-bg-sunken px-3 py-2 text-sm" role="alert">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" loading={loading} data-testid="auth-submit">
          {mode === "sign-in" ? t("auth.signIn") : t("auth.createAccount")}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        {mode === "sign-in" ? t("auth.newHere") : t("auth.haveAccount")}{" "}
        <Link href={`/${mode === "sign-in" ? "sign-up" : "sign-in"}${params.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`} className="text-fg underline underline-offset-4">
          {mode === "sign-in" ? t("auth.createAnAccount") : t("auth.signIn")}
        </Link>
      </p>
      {mode === "sign-up" && (
        <p className="mt-4 text-center text-xs text-muted">
          {t("auth.agreeA")}{" "}
          <Link href="/terms" className="underline">
            {t("auth.terms")}
          </Link>{" "}
          {t("auth.agreeAnd")}{" "}
          <Link href="/privacy" className="underline">
            {t("auth.privacy")}
          </Link>
          {t("auth.agreeEnd")}
        </p>
      )}
    </div>
  );
}
