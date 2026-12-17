import { cn } from "@/lib/utils";

export function PageHeader({ eyebrow, title, description, children, className }: { eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("border-b border-fg pb-7 pt-8 md:pt-10", className)}>
      {eyebrow && <div className="meta mb-3">{eyebrow}</div>}
      <h1 className="max-w-3xl text-[clamp(1.6rem,2.6vw,2.35rem)] font-medium leading-[1.05] tracking-[-0.035em]">{title}</h1>
      {description && <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{description}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  );
}
