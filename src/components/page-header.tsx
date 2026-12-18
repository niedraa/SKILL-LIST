import { cn } from "@/lib/utils";

export function PageHeader({ eyebrow, title, description, children, className }: { eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("pb-8 pt-10 md:pb-10 md:pt-14", className)}>
      {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
      <h1 className="max-w-3xl text-[clamp(1.8rem,3vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{title}</h1>
      {description && <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-muted">{description}</p>}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
