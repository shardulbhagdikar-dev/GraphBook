"use client";

import { useActionState } from "react";

import {
  createNotebook,
  type CreateNotebookState,
} from "@/app/(app)/notebooks/actions";

const initialState: CreateNotebookState = {};

export function CreateNotebookForm({
  notebookCount,
}: {
  notebookCount: number;
}) {
  const [state, formAction, isPending] = useActionState(
    createNotebook,
    initialState,
  );

  const limitReached = notebookCount >= 2;

  return (
    <form action={formAction} className="mt-8 flex max-w-xl gap-3">
      <div className="flex-1">
        <label htmlFor="title" className="sr-only">
          Notebook name
        </label>
        <input
          id="title"
          name="title"
          required
          maxLength={80}
          disabled={limitReached || isPending}
          placeholder="e.g. Product research"
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-violet-400 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {state.error ? (
          <p className="mt-2 text-sm text-red-400">{state.error}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={limitReached || isPending}
        className="h-10 rounded-md bg-violet-500 px-4 text-sm font-medium text-white hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending
          ? "Creating..."
          : limitReached
            ? "Limit reached"
            : "Create notebook"}
      </button>
    </form>
  );
}