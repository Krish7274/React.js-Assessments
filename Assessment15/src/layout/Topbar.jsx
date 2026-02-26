import React from "react";
import { useLocation } from "react-router-dom";

function titleFromPath(pathname) {
  if (pathname.includes("/products")) return "Products Manager";
  return "Dashboard";
}

export default function Topbar() {
  const { pathname } = useLocation();
  const title = titleFromPath(pathname);

  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-cocoa-950/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div>
          <div className="text-lg font-black">{title}</div>
          <div className="text-xs text-sand-200/70">
            Tailwind • React Hook Form • Lazy Loading
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-brick-600 shadow-[0_0_0_6px_rgba(212,44,44,0.12)]" />
            <span className="text-xs text-sand-200/70">Search placeholder</span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2">
            <div className="grid h-8 w-8 place-items-center rounded-full border border-brick-600/35 bg-brick-600/10 font-black">
              K
            </div>
            <div className="text-xs text-sand-200/70">Krish</div>
          </div>
        </div>
      </div>
    </header>
  );
}