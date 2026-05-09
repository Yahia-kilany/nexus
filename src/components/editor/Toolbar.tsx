"use client";

import { Editor } from "@tiptap/react";
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Heading1, 
  Heading2, 
  Code,
  Quote,
  Undo,
  Redo
} from "lucide-react";

export function Toolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;

  return (
    <div className="border-b p-2 flex items-center gap-1 bg-slate-50/50 sticky top-0 z-10 rounded-t-xl">
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("bold") ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <Bold size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("italic") ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <Italic size={18} />
      </button>
      <div className="w-px h-6 bg-slate-300 mx-1" />
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("heading", { level: 1 }) ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <Heading1 size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("heading", { level: 2 }) ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <Heading2 size={18} />
      </button>
      <div className="w-px h-6 bg-slate-300 mx-1" />
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("bulletList") ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <List size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("orderedList") ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <ListOrdered size={18} />
      </button>
      <div className="w-px h-6 bg-slate-300 mx-1" />
      <button
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("codeBlock") ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <Code size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={`p-2 rounded hover:bg-slate-200 transition-colors ${editor.isActive("blockquote") ? "bg-slate-200 text-indigo-600" : "text-slate-600"}`}
      >
        <Quote size={18} />
      </button>
      <div className="flex-1" />
      <button
        onClick={() => editor.chain().focus().undo().run()}
        className="p-2 rounded hover:bg-slate-200 text-slate-600"
      >
        <Undo size={18} />
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        className="p-2 rounded hover:bg-slate-200 text-slate-600"
      >
        <Redo size={18} />
      </button>
    </div>
  );
}
