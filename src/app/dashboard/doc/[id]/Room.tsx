"use client";

import { RoomProvider, LiveblocksProvider } from "../../../../../liveblocks.config";
import { CollaborativeEditor } from "@/components/editor/CollaborativeEditor";
import { ClientSideSuspense } from "@liveblocks/react";

export function Room({ 
  id, 
  children 
}: { 
  id: string, 
  children: React.ReactNode 
}) {
  return (
    <LiveblocksProvider>
      <RoomProvider id={id} initialPresence={{ cursor: null }}>
        <ClientSideSuspense
          fallback={
            <div className="flex items-center justify-center h-screen text-slate-400">
              Loading document...
            </div>
          }
        >
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}
