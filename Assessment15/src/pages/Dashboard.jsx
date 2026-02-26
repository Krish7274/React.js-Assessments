import React, { useCallback, useMemo, useState } from "react";
import Card from "../components/Card.jsx";
import DataTable from "../components/DataTable.jsx";

export default function Dashboard() {
  const [rows] = useState([
    { id: "A-101", item: "Cocoa Mug", price: "₹499", status: "Active" },
    { id: "A-102", item: "Brick Hoodie", price: "₹1299", status: "Low Stock" },
    { id: "A-103", item: "Brown Desk", price: "₹8999", status: "Active" }
  ]);

  const columns = useMemo(
    () => [
      { key: "id", label: "ID", className: "col-span-3 font-mono text-sand-200/80" },
      { key: "item", label: "Item", className: "col-span-4" },
      { key: "price", label: "Price", className: "col-span-3" },
      { key: "status", label: "Status", className: "col-span-2" }
    ],
    []
  );

  // ✅ useCallback for event handlers
  const onQuickAction = useCallback(() => {
    alert("Quick action clicked (placeholder)");
  }, []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Revenue" value="₹1,28,450" hint="This month" />
        <Card title="Orders" value="3,421" hint="Completed" />
        <Card title="Users" value="892" hint="Active users" />
        <Card title="Alerts" value="3" hint="Needs review" />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row">
        <div className="flex-1 rounded-xl2 border border-white/10 bg-white/5 p-4 shadow-soft">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-base font-black">Overview Table</div>
              <div className="text-xs text-sand-200/70">Reusable DataTable (memo)</div>
            </div>
            <button
              onClick={onQuickAction}
              className="rounded-xl2 border border-brick-600/35 bg-brick-600/15 px-3 py-2 text-xs font-bold hover:bg-brick-600/20"
            >
              Quick Action
            </button>
          </div>

          <div className="mt-3">
            <DataTable columns={columns} rows={rows} />
          </div>
        </div>

        <div className="w-full lg:w-[360px] rounded-xl2 border border-white/10 bg-gradient-to-b from-white/7 to-white/4 p-4 shadow-soft">
          <div className="text-base font-black">Visualization Placeholder</div>
          <div className="text-xs text-sand-200/70">No chart lib required</div>

          <div className="mt-4 rounded-xl2 border border-brick-600/25 bg-brick-600/10 p-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brick-600 shadow-[0_0_0_6px_rgba(212,44,44,0.12)]" />
              <span className="text-xs text-sand-200/70">Sales trend</span>
            </div>
            <div className="mt-3 flex items-end gap-2 h-28">
              {[10, 22, 14, 30, 18, 38, 26].map((v, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-xl bg-gradient-to-b from-brick-500 to-brick-700"
                  style={{ height: `${v * 2}px` }}
                />
              ))}
            </div>
            <div className="mt-2 text-xs text-sand-200/60">Bars are placeholders.</div>
          </div>
        </div>
      </div>
    </div>
  );
}