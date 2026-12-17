import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24">
      <div className="meta">Error 404</div>
      <h1 className="mt-4 max-w-3xl text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-[0.95] tracking-[-0.045em]">This page wandered off.</h1>
      <p className="mt-5 text-lg text-muted">The skill or page you’re looking for doesn’t exist — yet.</p>
      <div className="mt-8 flex gap-6 text-sm">
        <Link href="/" className="underline underline-offset-4">
          Browse the catalog
        </Link>
        <Link href="/workshop/new" className="underline underline-offset-4">
          Build it yourself
        </Link>
      </div>
    </div>
  );
}
