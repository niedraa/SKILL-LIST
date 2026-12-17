import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "../auth-form";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

function providers() {
  const p: string[] = [];
  if (process.env.GITHUB_CLIENT_ID) p.push("github");
  if (process.env.GOOGLE_CLIENT_ID) p.push("google");
  return p;
}

export default function Page() {
  return (
    <Suspense>
      <AuthForm mode="sign-in" providers={providers()} />
    </Suspense>
  );
}
