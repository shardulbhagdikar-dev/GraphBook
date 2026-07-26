"use server";

import { auth } from "@clerk/nextjs/server";
import { count, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";


import { db } from "@/db";
import { notebooks } from "@/db/schema";

export type CreateNotebookState = {
  error?: string;
};

const notebookSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a notebook name.")
    .max(80, "Notebook names must be 80 characters or fewer."),
});

export async function createNotebook(
  _previousState: CreateNotebookState,
  formData: FormData,
): Promise<CreateNotebookState> {
  const { userId } = await auth();

  if (!userId) {
    redirect("/");
  }

  const parsed = notebookSchema.safeParse({
    title: formData.get("title"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Invalid notebook name.",
    };
  }

  const [result] = await db
    .select({ notebookCount: count() })
    .from(notebooks)
    .where(eq(notebooks.clerkUserId, userId));

  if (Number(result?.notebookCount ?? 0) >= 2) {
    return {
      error: "You have reached the two-notebook limit for this account.",
    };
  }

  const [notebook] = await db
    .insert(notebooks)
    .values({
      clerkUserId: userId,
      title: parsed.data.title,
    })
    .returning({ id: notebooks.id });

    revalidatePath("/notebooks");
    redirect(`/notebooks/${notebook.id}`);
}