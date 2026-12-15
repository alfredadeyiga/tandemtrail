"use client";

import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  const title = pathname
    .split("/")
    .pop()
    ?.replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <header className="sticky top-0 z-20 flex gap-5 h-[68px] items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-9">
      <div className="flex items-center gap-3">
        <button
          className="grid h-10 w-10 place-items-center rounded-lg lg:hidden"
          aria-label="Open navigation"
        >
          ☰
        </button>

        <div className="hidden items-center gap-2 text-sm sm:flex">
          <span className="muted">Northstar Studio</span>
          <span className="muted">/</span>
          <span className="font-medium">{title || "Overview"}</span>
        </div>
        <span className="font-display text-xl sm:hidden">tandemtrail.</span>
      </div>

      <div className="flex items-center gap-3">
        <input
          className="field hidden md:block md:w-56"
          placeholder="Search this page…"
          data-filter-input="#pageRows"
        />

        <button
          className="relative grid h-10 w-16 cursor-pointer place-items-center rounded-lg text-muted hover:bg-canvas"
          aria-label="Notifications"
          data-toast="You are all caught up"
        >
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
          </svg>
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-teal ring-2 ring-white"></span>
        </button>

        <button
          className="btn btn-primary cursor-pointer w-48"
          data-open-modal="quickModal"
        >
          + <span className="hidden sm:inline">Quick add</span>
        </button>
      </div>
    </header>
  );
}
