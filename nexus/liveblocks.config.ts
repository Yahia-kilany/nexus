"use client";

import { createClient } from "@liveblocks/client";
import { createRoomContext, createLiveblocksContext } from "@liveblocks/react";

const client = createClient({
  authEndpoint: "/api/liveblocks-auth",
});

// Presence represents the properties that exist on every user in the Room
// and that will diff-and-sync in real time.
type Presence = {
  cursor: { x: number; y: number } | null;
};

// Storage represents the shared state that persists in the Room, even after
// all users leave.
type Storage = {
  // author: LiveObject<{ firstName: string, lastName: string }>,
  // ...
};

// UserMeta represents static information about each user that's retrieved from
// your own system (e.g. from your database)
type UserMeta = {
  id: string;
  info: {
    name: string;
    avatar: string;
    color: string;
  };
};

// RoomEvent represents custom events that can be broadcasted to the Room
type RoomEvent = {
  // type: "CHAT_MESSAGE",
  // message: string,
};

export const {
  suspense: {
    RoomProvider,
    useRoom,
    useMyPresence,
    useUpdateMyPresence,
    useOthers,
    useOthersMapped,
    useOthersConnectionIds,
    useOther,
    useBroadcastEvent,
    useEventListener,
    useSelf,
    useHistory,
    useUndo,
    useRedo,
    useCanUndo,
    useCanRedo,
    useStorage,
  },
} = createRoomContext<Presence, Storage, UserMeta, RoomEvent>(client);

export const {
  suspense: {
    LiveblocksProvider,
    useRoomInfo: useLiveblocksRoomInfo,
    useMarkInboxNotificationAsRead,
    useMarkAllInboxNotificationsAsRead,
    useInboxNotifications,
    useUnreadInboxNotificationsCount,
  },
} = createLiveblocksContext(client);
