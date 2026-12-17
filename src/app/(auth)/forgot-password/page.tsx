"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <div>
      <h1 className="text-[1.6rem] font-semibold tracking-[-0.03em]">Reset your password</h1>
      {sent ? (
        <p className="mt-6 rounded-xl border border-border bg-bg-sunken p-4 text-sm" role="status">
          If an account exists for that email, a reset link is on its way. It expires in 1 hour.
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
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <Button type="submit" size="lg" className="w-full" loading={loading}>
            Send reset link
          </Button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-muted">
        <Link href="/sign-in" className="hover:text-fg">
          ← Back to sign in
        </Link>
      </p>
    </div>
  );
}
