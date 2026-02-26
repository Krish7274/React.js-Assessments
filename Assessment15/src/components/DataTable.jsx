import React, { memo } from "react";

function DataTable({ columns, rows }) {
  return (
    <div className="overflow-hidden rounded-xl2 border border-white/10 bg-white/5 shadow-soft">
      <div className="grid grid-cols-12 gap-2 border-b border-white/10 bg-white/5 px-4 py-3 text-xs font-semibold text-sand-200/70">
        {columns.map((c) => (
          <div key={c.key} className={c.className || "col-span-3"}>
            {c.label}
          </div>
        ))}
      </div>

      <div className="divide-y divide-white/10">
        {rows.map((r) => (
          <div
            key={r.id}
            className="grid grid-cols-12 gap-2 px-4 py-3 text-sm hover:bg-white/5"
          >
            {columns.map((c) => (
              <div key={c.key} className={c.className || "col-span-3"}>
                {r[c.key]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default memo(DataTable);