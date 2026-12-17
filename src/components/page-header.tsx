import { cn } from "@/lib/utils";

export function PageHeader({ eyebrow, title, description, children, className }: { eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative pb-10 pt-14 md:pt-20", className)}>
      <div className="bg-grid pointer-events-none absolute inset-x-0 -top-16 h-80 opacity-60" aria-hidden />
      <div className="relative">
        {eyebrow && <div className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-accent-1">{eyebrow}</div>}
        <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-[-0.035em] md:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted md:text-lg">{description}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
