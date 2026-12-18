"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import { manageSubscription } from "@/app/actions/subscription";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";

export function ManageSubscriptionButton() {
  const [pending, start] = useTransition();
  const router = useRouter();
  const { t } = useLocale();
  return (
    <Button
      variant="secondary"
      loading={pending}
      data-testid="manage-subscription"
      onClick={() =>
        start(async () => {
          const r = await manageSubscription();
          if (r.url) window.location.assign(r.url);
          else if (r.canceled) {
            toast(t("account.canceledToast"));
            router.refresh();
          } else if (r.error) toast.error(r.error);
        })
      }
    >
      {t("account.manageBilling")}
    </Button>
  );
}

/** "You're on pay-per-skill…" with both plan prices in the visitor's currency. */
export function UpgradeNote() {
  const { t, price } = useLocale();
  return <span suppressHydrationWarning>{t("account.payPerSkill", { monthly: price("monthly"), yearly: price("yearly") })}</span>;
}

export function UpgradeCta() {
  const { t, price } = useLocale();
  return (
    <Link
      href="/pricing"
      className="inline-flex h-10 items-center rounded-full bg-fg px-5 text-[14px] font-medium text-bg transition-opacity hover:opacity-85"
      data-testid="upgrade-cta"
      suppressHydrationWarning
    >
      {t("account.upgrade", { price: price("monthly") })}
    </Link>
  );
}
