"use client";

import { useEffect, useState } from "react";
import { getDocuments } from "@/lib/actions";
import Link from "next/link";
import { FileText } from "lucide-react";
import { usePathname } from "next/navigation";

export function RecentDocuments({ 
  isCollapsed, 
  initialDocuments 
}: { 
  isCollapsed: boolean,
  initialDocuments: any[]
}) {
  const pathname = usePathname();
  // We use the initialDocuments passed from the server component.
  // When revalidatePath is called, this component will receive new props.
  const documents = initialDocuments.slice(0, 5);

  if (documents.length === 0) return null;

  return (
    <div className="mt-8">
      {!isCollapsed && (
        <h2 className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          Recent
        </h2>
      )}
      <div className="space-y-1 px-3">
        {documents.map((doc) => (
          <Link
            key={doc.id}
            href={`/dashboard/doc/${doc.id}`}
            className={`flex items-center gap-3 p-2 rounded-lg transition-colors group ${
              pathname === `/dashboard/doc/${doc.id}`
                ? "bg-slate-200 text-slate-900"
                : "text-slate-600 hover:bg-slate-200"
            }`}
          >
            <FileText size={18} className={pathname === `/dashboard/doc/${doc.id}` ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"} />
            {!isCollapsed && <span className="text-sm truncate">{doc.title}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}
