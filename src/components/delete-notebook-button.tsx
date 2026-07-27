"use client";

import { useTransition } from "react";

import { deleteNotebook } from "@/app/(app)/notebooks/actions";

export function DeleteNotebookButton({
  notebookId,
  notebookTitle,
}: {
  notebookId: string;
  notebookTitle: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${notebookTitle}"? This will permanently remove its sources and indexed content.`,
    );

    if (!confirmed) {
      return;
    }

    startTransition(async () => {
      await deleteNotebook(notebookId);
    });
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="rounded-md border border-red-900 px-3 py-2 text-sm font-medium text-red-300 hover:bg-red-950 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete notebook"}
    </button>
  );
}