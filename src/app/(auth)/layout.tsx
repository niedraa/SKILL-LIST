import { LazyScene } from "@/components/three/lazy-scene";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100dvh-4rem)] items-center gap-10 py-12 lg:grid-cols-2">
      <div className="mx-auto w-full max-w-sm">{children}</div>
      <div className="relative hidden h-[560px] overflow-hidden rounded-[2rem] border border-border bg-card lg:block">
        <LazyScene variant="crystal" className="absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 p-10">
          <p className="text-2xl font-semibold leading-snug tracking-tight">“A skill is the difference between asking Claude and briefing a specialist.”</p>
          <p className="mt-3 text-sm text-muted">The SkillList manifesto</p>
        </div>
      </div>
    </div>
  );
}
