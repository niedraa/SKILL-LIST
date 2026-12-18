"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { subscribe } from "@/app/actions/subscription";
import { Button } from "@/components/ui/button";

export function SubscribeButton({ plan, children, variant = "primary" }: { plan: "monthly" | "yearly"; children: React.ReactNode; variant?: "primary" | "secondary" }) {
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <Button
      size="lg"
      variant={variant}
      className="w-full"
      loading={pending}
      data-testid={`subscribe-${plan}`}
      onClick={() =>
        start(async () => {
          const res = await subscribe(plan);
          if (res.needsAuth) {
            toast("Create a free account to start All-access");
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
