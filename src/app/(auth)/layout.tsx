export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100dvh-3.5rem)] gap-12 py-16 lg:grid-cols-2">
      <div className="hidden flex-col justify-between border-r border-border pr-12 lg:flex">
        <p className="max-w-md text-[clamp(2rem,3.4vw,3.25rem)] font-medium leading-[1] tracking-[-0.045em]">
          A skill is the difference between asking Claude and briefing a specialist.
        </p>
        <p className="meta">SkillList — Claude Skills, written by specialists</p>
      </div>
      <div className="w-full max-w-sm lg:mx-auto lg:pt-8">{children}</div>
    </div>
  );
}
