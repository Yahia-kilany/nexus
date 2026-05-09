import { Sidebar } from "@/components/dashboard/Sidebar";
import { RedirectToSignIn, Show } from "@clerk/nextjs";
import { getDocuments } from "@/lib/actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const documents = await getDocuments();

  return (
    <div className="flex h-screen overflow-hidden">
      <Show when="signed-in">
        <Sidebar initialDocuments={documents} />
        <main className="flex-1 overflow-y-auto bg-white relative">
          {children}
        </main>
      </Show>
      <Show when="signed-out">
        <RedirectToSignIn />
      </Show>
    </div>
  );
}
