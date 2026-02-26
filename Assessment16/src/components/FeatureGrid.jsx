import React, { memo } from "react";
import FeatureCard from "./FeatureCard.jsx";

function FeatureGrid({ items, activeTag, onSelectTag }) {
  return (
    <section className="mt-6 sm:mt-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-black sm:text-2xl">Cards / Grid Layout</h2>
          <p className="mt-1 text-sm text-sand-200/70">
            Responsive grid: 1 col (mobile) → 2 (md) → 3 (lg) with clean spacing.
          </p>
        </div>

        <button
          onClick={() => onSelectTag(activeTag === "All" ? "Performance" : "All")}
          className="w-full sm:w-auto rounded-xl2 border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold hover:bg-white/10"
        >
          Toggle Filter
        </button>
      </div>

      {/* ✅ Responsive grid using sm/md/lg/xl */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3 xl:gap-5">
        {items.map((f) => (
          <FeatureCard key={f.id} title={f.title} desc={f.desc} tag={f.tag} />
        ))}
      </div>
    </section>
  );
}

export default memo(FeatureGrid);