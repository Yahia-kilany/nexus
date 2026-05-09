"use server";

import { db } from "@/db";
import { documents, workspaces } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, and, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createDocument(workspaceId?: string) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  let targetWorkspaceId = workspaceId;

  if (!targetWorkspaceId) {
    let workspace = await db.query.workspaces.findFirst({
      where: eq(workspaces.ownerId, userId),
    });

    if (!workspace) {
      const [newWorkspace] = await db.insert(workspaces).values({
        name: "My Workspace",
        ownerId: userId,
      }).returning();
      workspace = newWorkspace;
    }
    targetWorkspaceId = workspace.id;
  }

  const [document] = await db.insert(documents).values({
    title: "Untitled Document",
    workspaceId: targetWorkspaceId!,
    ownerId: userId,
  }).returning();

  revalidatePath("/dashboard");
  redirect(`/dashboard/doc/${document.id}`);
}

export async function updateDocument(id: string, title: string) {
  const { userId } = await auth();

  if (!userId) throw new Error("Unauthorized");

  await db.update(documents)
    .set({ title, updatedAt: new Date() })
    .where(and(eq(documents.id, id), eq(documents.ownerId, userId)));

  revalidatePath("/dashboard");
}

export async function deleteDocument(id: string) {
  const { userId } = await auth();

  if (!userId) throw new Error("Unauthorized");

  await db.delete(documents)
    .where(and(eq(documents.id, id), eq(documents.ownerId, userId)));

  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function getDocuments() {
  const { userId } = await auth();

  if (!userId) return [];

  return await db.query.documents.findMany({
    where: eq(documents.ownerId, userId),
    orderBy: [desc(documents.updatedAt)],
  });
}
