"use client";

import { deleteDocument } from "@/lib/actions";
import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";

export function DeleteButton({ docId }: { docId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.confirm("Are you sure you want to delete this document?")) {
      startTransition(async () => {
        await deleteDocument(docId);
      });
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isPending}
      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all bg-white/80 backdrop-blur-sm border shadow-sm disabled:opacity-50"
      title="Delete Document"
    >
      <Trash2 size={16} />
    </button>
  );
}
