"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/field";

export function ResetForm() {
  const params = useSearchParams();
  const token = params.get("token");
  const router = useRouter();
  const [error, setError] = useState<string | null>(params.get("error") ? "This link is invalid or expired." : null);
  const [loading, setLoading] = useState(false);
  return (
    <div>
      <h1 className="text-[1.6rem] font-semibold tracking-[-0.03em]">Choose a new password</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!token) return setError("Missing reset token.");
          setLoading(true);
          const res = await authClient.resetPassword({ newPassword: String(new FormData(e.currentTarget).get("password")), token });
          setLoading(false);
          if (res.error) return setError(res.error.message ?? "Could not reset password.");
          toast("Password updated — please sign in.");
          router.push("/sign-in");
        }}
      >
        <div>
          <Label htmlFor="password" hint="8+ characters">
            New password
          </Label>
          <Input id="password" name="password" type="password" required minLength={8} maxLength={128} autoComplete="new-password" />
        </div>
        {error && <p className="rounded-xl border border-border bg-bg-sunken px-3 py-2 text-sm">{error}</p>}
        <Button type="submit" size="lg" className="w-full" loading={loading} disabled={!token}>
          Update password
        </Button>
      </form>
    </div>
  );
}
