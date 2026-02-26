import React from "react";

export default function Loader({ label = "Loading..." }) {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="rounded-xl2 border border-white/10 bg-white/5 p-5 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-brick-600 shadow-[0_0_0_8px_rgba(212,44,44,0.12)]" />
          <div className="text-sm text-sand-200/80">{label}</div>
        </div>
        <div className="mt-4 space-y-3">
          <div className="h-3 w-3/4 rounded-full bg-white/10 animate-pulse" />
          <div className="h-3 w-full rounded-full bg-white/10 animate-pulse" />
          <div className="h-3 w-2/3 rounded-full bg-white/10 animate-pulse" />
        </div>
      </div>
    </div>
  );
}