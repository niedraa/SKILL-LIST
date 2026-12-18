/**
 * Sign-in / sign-up / password pages: one centred card over a slow, animated soft-light background.
 * The background moves with transforms only (no blur filters), so it stays smooth on any device.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate grid min-h-[calc(100dvh-5.25rem)] place-items-center overflow-hidden px-4 py-12">
      <div className="auth-bg pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <span className="auth-blob auth-blob-1" />
        <span className="auth-blob auth-blob-2" />
        <span className="auth-blob auth-blob-3" />
        <span className="auth-dots" />
      </div>
      <div className="w-full max-w-[26rem] rounded-3xl border border-border bg-bg-elev/95 p-7 shadow-[0_30px_80px_-30px_rgba(15,15,20,0.25)] sm:p-9">{children}</div>
    </div>
  );
}
