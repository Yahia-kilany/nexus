import { db } from "@/db";
import { documents } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { notFound, redirect } from "next/navigation";
import { CollaborativeEditor } from "@/components/editor/CollaborativeEditor";
import { Room } from "./Room";

export default async function DocumentPage({
  params,
}: {
  params: { id: string };
}) {
  const { userId } = await auth();
  const { id } = await params;

  if (!userId) {
    redirect("/");
  }

  const document = await db.query.documents.findFirst({
    where: eq(documents.id, id),
  });

  if (!document) {
    notFound();
  }

  // Check permissions (only owner for now)
  if (document.ownerId !== userId) {
    redirect("/dashboard");
  }

  return (
    <Room id={id}>
      <CollaborativeEditor docId={id} initialTitle={document.title} />
    </Room>
  );
}
