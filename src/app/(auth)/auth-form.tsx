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
  const [error, setError] = useState<string | null>(params.get("error") ? "social" : null);
  const id = useId();
  const { t } = useLocale();
  const [social, setSocial] = useState<string | null>(null);
  const [linkState, setLinkState] = useState<"idle" | "sending" | "sent">("idle");
  const prefill = params.get("email") ?? "";

  async function sendLink(form: HTMLFormElement | null) {
    const email = String(new FormData(form ?? undefined).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError(t("cart.emailInvalid"));
      return;
    }
    setError(null);
    setLinkState("sending");
    const res = await authClient.signIn.magicLink({ email, callbackURL: next });
    if (res.error) {
      setLinkState("idle");
      setError(res.error.message ?? t("auth.genericError"));
    } else setLinkState("sent");
  }

  async function continueWith(provider: "google" | "github") {
    setError(null);
    setSocial(provider);
    const res = await authClient.signIn.social({ provider, callbackURL: next, errorCallbackURL: `/sign-in?error=${provider}` });
    // On success the browser is already leaving for the provider.
    if (res?.error) {
      setSocial(null);
      setError(t("auth.socialUnavailable"));
    }
  }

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
            {providers.includes("google") && (
              <Button variant="secondary" size="lg" className="w-full gap-3" onClick={() => continueWith("google")} loading={social === "google"} data-testid="google-sign-in">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.81z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.9l-3.87-3.01c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.95H1.27v3.1A12 12 0 0 0 12 24z" />
                  <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58v-3.1H1.27a12 12 0 0 0 0 10.78l4-3.1z" />
                  <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.43-3.43A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.27 6.61l4 3.1C6.22 6.88 8.87 4.77 12 4.77z" />
                </svg>
                {t("auth.google")}
              </Button>
            )}
            {providers.includes("github") && (
              <Button variant="secondary" size="lg" className="w-full" onClick={() => continueWith("github")} loading={social === "github"}>
                {t("auth.github")}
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
          <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required placeholder="you@example.com" defaultValue={prefill} />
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
            {error === "social" ? t("auth.socialFailed") : error}
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" loading={loading} data-testid="auth-submit">
          {mode === "sign-in" ? t("auth.signIn") : t("auth.createAccount")}
        </Button>
        {mode === "sign-in" && (
          <button
            type="button"
            onClick={(e) => sendLink(e.currentTarget.form)}
            disabled={linkState !== "idle"}
            className="w-full rounded-full py-2 text-[13.5px] text-fg-soft underline-offset-4 hover:underline disabled:no-underline disabled:opacity-70"
            data-testid="magic-link"
          >
            {linkState === "sent" ? t("auth.linkSent") : linkState === "sending" ? t("common.loading") : t("auth.emailMeLink")}
          </button>
        )}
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
