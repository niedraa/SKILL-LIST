import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <div className="text-gradient text-8xl font-semibold tracking-tighter">404</div>
        <h1 className="mt-4 text-2xl font-semibold">This page wandered off</h1>
        <p className="mt-2 text-muted">The skill or page you’re looking for doesn’t exist (yet).</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/skills">Browse skills</ButtonLink>
          <ButtonLink href="/workshop/new" variant="secondary">
            Build it yourself
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
