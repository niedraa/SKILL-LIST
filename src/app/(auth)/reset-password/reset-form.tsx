"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";
import { useLocale } from "@/i18n/locale";

export function ResetForm() {
  const params = useSearchParams();
  const token = params.get("token");
  const router = useRouter();
  const { t } = useLocale();
  const [error, setError] = useState<string | null>(params.get("error") ? "invalid" : null);
  const [loading, setLoading] = useState(false);
  return (
    <div>
      <h1 className="text-[1.75rem] font-semibold tracking-[-0.035em]">{t("auth.newPasswordTitle")}</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!token) return setError(t("auth.missingToken"));
          setLoading(true);
          const res = await authClient.resetPassword({ newPassword: String(new FormData(e.currentTarget).get("password")), token });
          setLoading(false);
          if (res.error) return setError(res.error.message ?? t("auth.resetFailed"));
          toast(t("auth.passwordUpdated"));
          router.push("/sign-in");
        }}
      >
        <div>
          <Label htmlFor="password" hint={t("auth.minChars")}>
            {t("auth.newPassword")}
          </Label>
          <Input id="password" name="password" type="password" required minLength={8} maxLength={128} autoComplete="new-password" />
        </div>
        {error && <p className="rounded-xl bg-bg-sunken px-3 py-2 text-sm" role="alert">{error === "invalid" ? t("auth.invalidLink") : error}</p>}
        <Button type="submit" size="lg" className="w-full" loading={loading} disabled={!token}>
          {t("auth.updatePassword")}
        </Button>
      </form>
    </div>
  );
}
