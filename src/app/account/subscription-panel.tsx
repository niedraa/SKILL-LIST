"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import { manageSubscription } from "@/app/actions/subscription";
import { Button } from "@/components/ui/button";

export function ManageSubscriptionButton() {
  const [pending, start] = useTransition();
  const router = useRouter();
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
            toast("Subscription canceled");
            router.refresh();
          } else if (r.error) toast.error(r.error);
        })
      }
    >
      Manage billing
    </Button>
  );
}

export function UpgradeCta() {
  return (
    <Link href="/pricing" className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 text-sm font-medium text-white hover:opacity-90" data-testid="upgrade-cta">
      Get All-access — €20/month
    </Link>
  );
}
