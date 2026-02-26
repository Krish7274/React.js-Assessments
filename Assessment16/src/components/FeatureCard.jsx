import React, { memo } from "react";

function FeatureCard({ title, desc, tag }) {
  return (
    <div className="group rounded-xl2 border border-white/10 bg-white/5 p-4 shadow-soft transition hover:bg-white/7">
      <div className="flex items-start justify-between gap-2">
        <div className="text-base font-black">{title}</div>
        <span className="rounded-full border border-moss-600/25 bg-moss-600/10 px-2 py-1 text-[11px] text-sand-200/80">
          {tag}
        </span>
      </div>

      <p className="mt-2 text-sm text-sand-200/70 leading-relaxed">{desc}</p>

      <div className="mt-4 flex items-center gap-2 text-xs text-sand-200/70">
        <span className="h-2 w-2 rounded-full bg-moss-500 shadow-[0_0_0_6px_rgba(34,197,94,0.10)]" />
        <span className="group-hover:text-leaf-100 transition">Responsive-ready</span>
      </div>
    </div>
  );
}

export default memo(FeatureCard);