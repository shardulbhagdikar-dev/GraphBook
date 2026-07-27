import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { DeleteNotebookButton } from "@/components/delete-notebook-button";

import { db } from "@/db";
import { notebooks } from "@/db/schema";

export default async function NotebookPage({
  params,
}: {
  params: Promise<{ notebookId: string }>;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  const { notebookId } = await params;

  const [notebook] = await db
    .select({
      id: notebooks.id,
      title: notebooks.title,
    })
    .from(notebooks)
    .where(
      and(
        eq(notebooks.id, notebookId),
        eq(notebooks.clerkUserId, userId),
      ),
    )
    .limit(1);

  if (!notebook) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-50 sm:p-10">
      <section className="mx-auto max-w-6xl">
        <header className="flex items-start justify-between gap-4">
          <div>
            <Link href="/notebooks" className="text-sm font-medium text-violet-300 hover:text-violet-200">
              ← Back to notebooks
            </Link>
              <p className="mt-6 text-sm font-medium text-violet-300">Notebook</p>
                <h1 className="mt-1 text-3xl font-semibold">{notebook.title}</h1>
          </div>

          <DeleteNotebookButton notebookId={notebook.id} notebookTitle={notebook.title}/>
        </header>

        <div className="mt-10 rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-10">
          <h2 className="text-lg font-medium">Add your first source</h2>
          <p className="mt-2 text-sm text-slate-400">
            PDF, text, website, VTT, and YouTube ingestion will live here.
          </p>
        </div>
      </section>
    </main>
  );
}