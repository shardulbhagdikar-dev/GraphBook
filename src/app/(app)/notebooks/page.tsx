import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import {auth} from "@clerk/nextjs/server";
import {desc, eq} from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { notebooks } from "@/db/schema";
import { CreateNotebookForm } from "@/components/create-notebook-form";



export default async function NotebooksPage() {
  const { userId } = await auth();
  const user = await currentUser();

  if (!userId || !user) {
    redirect("/");
  }

  const userNotebooks = await db
    .select({
      id: notebooks.id,
      title: notebooks.title,
      createdAt: notebooks.createdAt,
    })
    .from(notebooks)
    .where(eq(notebooks.clerkUserId, userId))
    .orderBy(desc(notebooks.createdAt));

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-50 sm:p-10">
      <section className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-violet-300">Workspace</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              {user.firstName}'s notebooks
            </h1>
          </div>

          <CreateNotebookForm notebookCount={userNotebooks.length} />
        </header>

        {userNotebooks.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-10 text-center">
            <h2 className="text-lg font-medium">No notebooks yet</h2>
            <p className="mt-2 text-sm text-slate-400">
              Create a notebook to begin adding sources and asking questions.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {userNotebooks.map((notebook) => (
              <Link
                key={notebook.id}
                href={`/notebooks/${notebook.id}`}
                className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-violet-500 hover:bg-slate-800"
              >
                <h2 className="font-medium">{notebook.title}</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Created{" "}
                  {notebook.createdAt.toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}