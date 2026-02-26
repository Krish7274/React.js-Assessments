import React, { memo, useState } from "react";

const tags = ["All", "Tailwind", "Grid", "Performance", "Theme", "UI"];

function Navbar({ activeTag, onSelectTag }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-soil-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-moss-600 to-moss-700 shadow-[0_0_0_6px_rgba(34,197,94,0.12)]" />
          <div>
            <div className="font-black tracking-wide">GreenBrown UI</div>
            <div className="text-xs text-sand-200/70">Responsive Tailwind Layouts</div>
          </div>
        </div>

        {/* Desktop tags */}
        <nav className="hidden lg:flex items-center gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => onSelectTag(t)}
              className={`rounded-full border px-3 py-2 text-xs transition ${
                activeTag === t
                  ? "border-moss-600/40 bg-moss-600/15 text-leaf-50"
                  : "border-white/10 bg-white/5 text-sand-200/80 hover:bg-white/10"
              }`}
            >
              {t}
            </button>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen((p) => !p)}
          className="lg:hidden rounded-xl2 border border-white/10 bg-white/5 px-3 py-2 text-xs hover:bg-white/10"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile tags */}
      {open ? (
        <div className="lg:hidden border-t border-white/10 px-4 pb-4 sm:px-6">
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => {
                  onSelectTag(t);
                  setOpen(false);
                }}
                className={`rounded-full border px-3 py-2 text-xs transition ${
                  activeTag === t
                    ? "border-moss-600/40 bg-moss-600/15 text-leaf-50"
                    : "border-white/10 bg-white/5 text-sand-200/80"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default memo(Navbar);