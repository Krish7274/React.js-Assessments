import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen border-r border-white/10 bg-cocoa-900/60 backdrop-blur-xl">
      <div className="p-4">
        <div className="flex items-center gap-3 rounded-xl2 border border-white/10 bg-white/5 px-3 py-3 shadow-soft">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-brick-600 to-brick-700 shadow-[0_0_0_6px_rgba(212,44,44,0.12)]" />
          <div>
            <div className="font-black tracking-wide">AdminForge</div>
            <div className="text-xs text-sand-200/70">Brown ✦ Red UI</div>
          </div>
        </div>

        <nav className="mt-4 space-y-2">
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              `block rounded-xl2 border px-3 py-3 transition ${
                isActive
                  ? "border-brick-600/40 bg-brick-600/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`
            }
          >
            <div className="font-semibold">Dashboard</div>
            <div className="text-xs text-sand-200/70">Cards + table preview</div>
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `block rounded-xl2 border px-3 py-3 transition ${
                isActive
                  ? "border-brick-600/40 bg-brick-600/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`
            }
          >
            <div className="font-semibold">Products</div>
            <div className="text-xs text-sand-200/70">Form (React Hook Form)</div>
          </NavLink>
        </nav>

        <div className="mt-6 rounded-xl2 border border-white/10 bg-white/5 p-3">
          <div className="text-xs text-sand-200/70">Performance</div>
          <div className="mt-1 text-sm font-semibold">React.memo + useCallback</div>
        </div>
      </div>
    </aside>
  );
}