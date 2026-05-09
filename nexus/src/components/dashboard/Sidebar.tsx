"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  User
} from "lucide-react";
import { useState, useTransition } from "react";
import { UserButton } from "@clerk/nextjs";
import { createDocument } from "@/lib/actions";
import { RecentDocuments } from "./RecentDocuments";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: FileText, label: "My Documents", href: "/dashboard/documents" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export function Sidebar({ initialDocuments }: { initialDocuments: any[] }) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleCreateDocument = () => {
    startTransition(async () => {
      await createDocument();
    });
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="lg:hidden fixed bottom-4 right-4 z-50 p-3 bg-indigo-600 text-white rounded-full shadow-lg"
      >
        {isCollapsed ? <Plus size={24} /> : <ChevronLeft size={24} />}
      </button>

      <div 
        className={`h-screen border-r bg-slate-50 transition-all duration-300 flex flex-col fixed lg:relative z-40 ${
          isCollapsed ? "-translate-x-full lg:translate-x-0 lg:w-16" : "translate-x-0 w-64"
        }`}
      >
      <div className="p-4 flex items-center justify-between">
        {!isCollapsed && <h1 className="font-bold text-xl text-indigo-600">Nexus</h1>}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 hover:bg-slate-200 rounded"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="flex-1 px-3 space-y-1">
        <button 
          disabled={isPending}
          onClick={handleCreateDocument}
          className="w-full flex items-center gap-3 p-2 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors text-slate-700 font-medium mb-6 bg-indigo-50 border border-indigo-100 disabled:opacity-50"
        >
          <Plus size={20} />
          {!isCollapsed && <span>{isPending ? "Creating..." : "New Document"}</span>}
        </button>

        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
              pathname === item.href 
                ? "bg-indigo-100 text-indigo-700" 
                : "text-slate-600 hover:bg-slate-200"
            }`}
          >
            <item.icon size={20} />
            {!isCollapsed && <span>{item.label}</span>}
          </Link>
        ))}

        <RecentDocuments isCollapsed={isCollapsed} initialDocuments={initialDocuments} />
      </div>

      <div className="p-4 border-t flex items-center gap-3">
        <UserButton />
        {!isCollapsed && (
          <div className="flex flex-col">
            <span className="text-sm font-medium">Account</span>
          </div>
        )}
      </div>
      </div>
    </>
  );
}

