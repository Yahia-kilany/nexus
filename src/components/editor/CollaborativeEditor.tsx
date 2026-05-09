"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Collaboration from "@tiptap/extension-collaboration";
import CollaborationCursor from "@tiptap/extension-collaboration-cursor";
import * as Y from "yjs";
import { useRoom, useSelf } from "../../../liveblocks.config";
import { useEffect, useState } from "react";
import { Toolbar } from "./Toolbar";
import { Avatars } from "./Avatars";
import { updateDocument, deleteDocument } from "@/lib/actions";
import { Trash2 } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { LiveblocksYjsProvider } from "@liveblocks/yjs";

export function CollaborativeEditor({ docId, initialTitle }: { docId: string, initialTitle: string }) {
  const room = useRoom();
  const self = useSelf();
  
  const [yDoc, setYDoc] = useState<Y.Doc | null>(null);
  const [provider, setProvider] = useState<LiveblocksYjsProvider | null>(null);
  const [title, setTitle] = useState(initialTitle);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!room) return;

    const doc = new Y.Doc();
    const p = new LiveblocksYjsProvider(room, doc);
    
    setYDoc(doc);
    setProvider(p);

    return () => {
      p.destroy();
      doc.destroy();
    };
  }, [room]);

  const debouncedUpdate = useDebouncedCallback(async (newTitle: string) => {
    await updateDocument(docId, newTitle);
  }, 1000);

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    debouncedUpdate(newTitle);
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this document?")) {
      setIsDeleting(true);
      await deleteDocument(docId);
    }
  };

  if (!self || !room || !yDoc || !provider) {
    return (
      <div className="flex items-center justify-center h-screen text-slate-400">
        Connecting to document...
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <header className="h-14 border-b px-6 flex items-center justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <input 
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className="font-semibold text-slate-800 bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded px-1"
          />
          <div className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Live
          </div>
          <button 
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all disabled:opacity-50"
            title="Delete Document"
          >
            <Trash2 size={18} />
          </button>
        </div>
        <Avatars />
      </header>
      
      <main className="flex-1 overflow-y-auto bg-slate-50/30 p-8">
        <div className="max-w-4xl mx-auto bg-white shadow-sm border rounded-xl min-h-full">
          <TiptapEditor doc={yDoc} provider={provider} self={self} />
        </div>
      </main>
    </div>
  );
}

function TiptapEditor({ doc, provider, self }: { doc: Y.Doc, provider: any, self: any }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Collaboration.configure({
        document: doc,
      }),
      CollaborationCursor.configure({
        provider: provider,
        user: {
          name: self?.info?.name ?? "Anonymous",
          color: self?.info?.color ?? "#6366f1",
          avatar: self?.info?.avatar,
        },
      }),
    ],
    editorProps: {
      attributes: {
        class: "prose prose-slate max-w-none focus:outline-none p-12 min-h-[500px]",
      },
    },
  });

  return (
    <>
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </>
  );
}
