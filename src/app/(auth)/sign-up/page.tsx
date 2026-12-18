import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "../auth-form";

export const metadata: Metadata = { title: "Create account", robots: { index: false } };

function providers() {
  // Static page: runtime secrets aren't known at build time, so Google is always offered
  // (the button explains if it isn't configured yet). GitHub stays opt-in at build time.
  const p: string[] = ["google"];
  if (process.env.GITHUB_CLIENT_ID) p.push("github");
  return p;
}

export default function Page() {
  return (
    <Suspense>
      <AuthForm mode="sign-up" providers={providers()} />
    </Suspense>
  );
}
