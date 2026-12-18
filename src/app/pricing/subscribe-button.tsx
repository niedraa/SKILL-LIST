"use client";

import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";
import { subscribe } from "@/app/actions/subscription";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { useLocale } from "@/i18n/locale";
import { cn } from "@/lib/utils";

const EMAIL_KEY = "yodaskills:email";
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Starts the subscription. Signed out: asks only for an email, no account to create. */
export function SubscribeButton({
  plan,
  children,
  variant = "primary",
  inverse = false,
  className,
}: {
  plan: "monthly" | "yearly";
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  /** White pill, for use on a dark card. */
  inverse?: boolean;
  className?: string;
}) {
  const [pending, start] = useTransition();
  const { t, currency } = useLocale();
  const { data: session } = useSession();
  const [asking, setAsking] = useState(false);
  const [email, setEmail] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function go() {
    const guest = !session;
    if (guest && !asking) {
      setEmail(window.localStorage.getItem(EMAIL_KEY) ?? "");
      setAsking(true);
      setTimeout(() => input.current?.focus(), 0);
      return;
    }
    if (guest && !isEmail(email)) {
      toast.error(t("cart.emailInvalid"));
      input.current?.focus();
      return;
    }
    start(async () => {
      if (guest) window.localStorage.setItem(EMAIL_KEY, email.trim());
      const res = await subscribe(plan, currency, guest ? email.trim() : undefined);
      if (res.needsEmail) {
        setAsking(true);
        setTimeout(() => input.current?.focus(), 0);
      } else if (res.error) toast.error(res.error);
      // Full navigation: the success page may hand over to the sign-in endpoint (guest auto-login).
      else if (res.url) window.location.assign(res.url);
    });
  }

  return (
    <div className="grid w-full gap-2">
      {asking && (
        <input
          ref={input}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={t("cart.emailPlaceholder")}
          aria-label={t("cart.emailLabel")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && go()}
          className={cn("h-11 w-full rounded-full border px-4 text-[14.5px] outline-none", inverse ? "border-white/20 bg-white/10 text-white placeholder:text-white/50" : "border-border bg-bg")}
          data-testid={`subscribe-email-${plan}`}
        />
      )}
      <Button
        size="lg"
        variant={variant}
        className={cn("w-full", inverse && "border-bg bg-bg text-fg hover:opacity-90", className)}
        loading={pending}
        data-testid={`subscribe-${plan}`}
        suppressHydrationWarning
        onClick={go}
      >
        {asking ? t("cart.continueToPayment") : children}
      </Button>
      {asking && <p className={cn("text-center text-[11.5px]", inverse ? "text-white/60" : "text-muted")}>{t("cart.noAccount")}</p>}
    </div>
  );
}
