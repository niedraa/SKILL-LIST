"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { subscribe } from "@/app/actions/subscription";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";
import { cn } from "@/lib/utils";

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
  const router = useRouter();
  const { t, currency } = useLocale();
  return (
    <Button
      size="lg"
      variant={variant}
      className={cn("w-full", inverse && "border-bg bg-bg text-fg hover:opacity-90", className)}
      loading={pending}
      data-testid={`subscribe-${plan}`}
      suppressHydrationWarning
      onClick={() =>
        start(async () => {
          const res = await subscribe(plan, currency);
          if (res.needsAuth) {
            toast(t("pricing.needsAccount"));
            router.push(`/sign-up?next=/pricing`);
          } else if (res.error) toast.error(res.error);
          else if (res.url) {
            if (res.url.startsWith("/")) router.push(res.url);
            else window.location.assign(res.url);
          }
        })
      }
    >
      {children}
    </Button>
  );
}
