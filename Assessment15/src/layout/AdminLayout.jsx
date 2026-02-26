import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Topbar from "./Topbar.jsx";

export default function AdminLayout() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <main className="min-h-screen">
        <Topbar />
        <div className="mx-auto max-w-6xl p-4 sm:p-6">{<Outlet />}</div>
      </main>
    </div>
  );
}