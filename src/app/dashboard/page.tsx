import { getDocuments, deleteDocument } from "@/lib/actions";
import { FileText, Clock, MoreVertical, Trash2 } from "lucide-react";
import Link from "next/link";
import { DeleteButton } from "@/components/dashboard/DeleteButton";

export default async function DashboardPage() {
  const documents = await getDocuments();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome to Nexus</h1>
          <p className="text-slate-500 mt-1">Access your recent documents and workspaces.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {documents.map((doc) => (
          <div 
            key={doc.id} 
            className="group relative p-4 border rounded-xl hover:border-indigo-400 hover:shadow-sm transition-all bg-white flex flex-col"
          >
            <Link href={`/dashboard/doc/${doc.id}`} className="flex-1">
              <div className="w-full aspect-video bg-slate-100 rounded-lg mb-3 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
                <FileText className="text-slate-400 group-hover:text-indigo-400" size={40} />
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-slate-800 line-clamp-1">{doc.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
                    <Clock size={12} />
                    <span>{new Date(doc.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </Link>
            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <DeleteButton docId={doc.id} />
            </div>
          </div>
        ))}

        {documents.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed rounded-2xl bg-slate-50">
            <div className="bg-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-sm">
              <FileText className="text-slate-300" size={32} />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No documents yet</h3>
            <p className="text-slate-500 max-w-xs mx-auto mt-1">
              Click the "New Document" button in the sidebar to create your first collaborative doc.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
