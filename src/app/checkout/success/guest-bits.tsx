"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";

/** While a payment is being confirmed, re-checks every 2.5 s (for up to 3 minutes). */
export function AutoRefresh() {
  const router = useRouter();
  useEffect(() => {
    let n = 0;
    const id = setInterval(() => (++n > 72 ? clearInterval(id) : router.refresh()), 2500);
    return () => clearInterval(id);
  }, [router]);
  return null;
}

/** Emails a one-click sign-in link to the account that received the purchase. */
export function SendLink({ email, next }: { email: string; next: string }) {
  const { t } = useLocale();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  return (
    <div className="mt-7 flex flex-col items-center gap-2">
      <Button
        size="lg"
        loading={state === "sending"}
        disabled={state === "sent"}
        onClick={async () => {
          setState("sending");
          const res = await authClient.signIn.magicLink({ email, callbackURL: next });
          setState(res.error ? "error" : "sent");
        }}
        data-testid="send-sign-in-link"
      >
        {state === "sent" ? t("checkout.linkSent") : t("checkout.sendLink")}
      </Button>
      {state === "error" && <p className="text-[13px] text-muted">{t("auth.genericError")}</p>}
    </div>
  );
}
