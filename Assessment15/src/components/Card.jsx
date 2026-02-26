import React, { memo } from "react";

function Card({ title, value, hint }) {
  return (
    <div className="rounded-xl2 border border-white/10 bg-white/5 p-4 shadow-soft">
      <div className="text-xs text-sand-200/70">{title}</div>
      <div className="mt-2 text-2xl font-black">{value}</div>
      {hint ? <div className="mt-2 text-xs text-sand-200/70">{hint}</div> : null}
    </div>
  );
}

export default memo(Card);