import { PageHeader } from "./page-header";

export function ProsePage({ eyebrow, title, description, children }: { eyebrow?: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="container-page max-w-3xl">
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <article className="card-soft prose prose-skill prose-numbered max-w-none px-6 py-8 prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 first:prose-h2:mt-0 md:px-10 md:py-10">{children}</article>
    </div>
  );
}
