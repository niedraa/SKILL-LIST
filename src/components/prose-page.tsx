import { PageHeader } from "./page-header";

export function ProsePage({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="container-page max-w-3xl">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <article className="prose prose-skill prose-numbered max-w-none prose-headings:tracking-tight prose-h2:mt-12">{children}</article>
    </div>
  );
}
