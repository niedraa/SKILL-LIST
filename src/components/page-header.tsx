import { cn } from "@/lib/utils";

export function PageHeader({ eyebrow, title, description, children, className }: { eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("border-b border-fg pb-10 pt-12 md:pt-16", className)}>
      {eyebrow && <div className="meta mb-5">{eyebrow}</div>}
      <h1 className="max-w-4xl text-[clamp(2.2rem,5vw,4.25rem)] font-medium leading-[0.97] tracking-[-0.045em]">{title}</h1>
      {description && <p className="mt-5 max-w-2xl text-lg leading-snug tracking-[-0.01em] text-muted">{description}</p>}
      {children && <div className="mt-8">{children}</div>}
    </div>
  );
}
