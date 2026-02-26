import React, { memo } from "react";

function Hero() {
  return (
    <section className="mt-6 sm:mt-10">
      <div className="rounded-xl2 border border-white/10 bg-gradient-to-b from-white/7 to-white/4 p-5 sm:p-7 shadow-soft">
        <div className="inline-flex items-center gap-2 rounded-full border border-moss-600/25 bg-moss-600/10 px-3 py-1 text-xs text-sand-200/80">
          <span className="h-2 w-2 rounded-full bg-moss-500 shadow-[0_0_0_6px_rgba(34,197,94,0.12)]" />
          Tailwind Responsive UI • Assessment 16
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h1 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              Build <span className="text-leaf-200">responsive</span> sections
              <br className="hidden sm:block" /> with a brown + green vibe
            </h1>

            <p className="mt-3 max-w-2xl text-sm text-sand-200/70 sm:text-base">
              This project includes Navbar, Hero, Grid Cards and Footer using utility-first Tailwind classes with
              responsive breakpoints: <b>sm</b>, <b>md</b>, <b>lg</b>, <b>xl</b>. Reusable components are optimized using{" "}
              <b>React.memo</b> and callbacks.
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button className="rounded-xl2 border border-moss-600/35 bg-moss-600/15 px-4 py-3 text-sm font-bold hover:bg-moss-600/20">
                Explore Sections
              </button>
              <button className="rounded-xl2 border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold hover:bg-white/10">
                View Components
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-sand-200/80">
                sm → stacked
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-sand-200/80">
                md → 2 columns
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-sand-200/80">
                lg/xl → wider layout
              </span>
            </div>
          </div>

          <div className="rounded-xl2 border border-white/10 bg-soil-900/40 p-4">
            <div className="text-sm font-bold">Responsive Preview</div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-14 rounded-xl bg-gradient-to-b from-moss-600/35 to-white/5 border border-white/10"
                />
              ))}
            </div>
            <div className="mt-3 text-xs text-sand-200/70">
              Grid changes with <b>sm/lg/xl</b>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);