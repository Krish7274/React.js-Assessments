import React, { memo } from "react";

function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 bg-soil-950/60">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-black">Assessment 16</div>
            <div className="text-xs text-sand-200/70">Responsive layouts with Tailwind + memo</div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-sand-200/80">
              sm/md/lg/xl
            </span>
            <span className="rounded-full border border-moss-600/25 bg-moss-600/10 px-3 py-1 text-xs text-sand-200/80">
              Brown + Green theme
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default memo(Footer);