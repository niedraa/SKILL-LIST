"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { useLocale } from "@/i18n/locale";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { t } = useLocale();
  return (
    <div>
      <h1 className="text-[1.75rem] font-semibold tracking-[-0.035em]">{t("auth.resetTitle")}</h1>
      {sent ? (
        <p className="mt-6 rounded-2xl bg-bg-sunken p-4 text-sm" role="status">
          {t("auth.resetSent")}
        </p>
      ) : (
        <form
          className="mt-8 space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            setLoading(true);
            const email = String(new FormData(e.currentTarget).get("email"));
            await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" });
            setLoading(false);
            setSent(true);
          }}
        >
          <div>
            <Label htmlFor="email">{t("auth.email")}</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <Button type="submit" size="lg" className="w-full" loading={loading}>
            {t("auth.sendLink")}
          </Button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-muted">
        <Link href="/sign-in" className="hover:text-fg">
          {t("auth.backToSignIn")}
        </Link>
      </p>
    </div>
  );
}
