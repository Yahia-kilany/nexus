"use client";

import { useOthers, useSelf } from "../../../liveblocks.config";

export function Avatars() {
  const others = useOthers();
  const self = useSelf();

  return (
    <div className="flex items-center -space-x-2 overflow-hidden">
      {others.map(({ connectionId, info }) => (
        <Avatar key={connectionId} src={info.avatar} name={info.name} color={info.color} />
      ))}
      {self && (
        <div className="relative border-2 border-white rounded-full">
           <Avatar src={self.info.avatar} name={self.info.name} color={self.info.color} />
           <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
        </div>
      )}
    </div>
  );
}

function Avatar({ src, name, color }: { src: string; name: string; color: string }) {
  return (
    <div 
      className="inline-block h-8 w-8 rounded-full ring-2 ring-white overflow-hidden bg-slate-200 flex items-center justify-center border-2"
      style={{ borderColor: color }}
      title={name}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span className="text-xs font-medium text-slate-600">
          {name.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}
