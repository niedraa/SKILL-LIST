import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getOwnDraft, rowToDraft } from "@/lib/workshop";
import { Editor } from "./editor";
import { aiDraftEnabled } from "@/lib/ai-draft";

export const metadata: Metadata = { title: "Workshop editor", robots: { index: false } };

export default function EditorPage(props: PageProps<"/workshop/[id]">) {
  return (
    <Suspense fallback={<div className="container-page py-10"><div className="skeleton h-[70vh]" /></div>}>
      <EditorLoader params={props.params} />
    </Suspense>
  );
}

async function EditorLoader({ params }: { params: PageProps<"/workshop/[id]">["params"] }) {
  const { id } = await params;
  const user = await requireUser();
  const row = await getOwnDraft(user.id, id);
  if (!row) notFound();
  return <Editor id={row.id} initial={rowToDraft(row)} initialStatus={row.status} reviewNote={row.reviewNote} authorName={user.name} aiEnabled={aiDraftEnabled()} />;
}
