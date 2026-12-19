"use client";

import Link from "next/link";
import NavLink from "../ui/nav-link";

type NavSidebarProps = {
  action: () => void;
};

export default function NavSidebar({ action }: NavSidebarProps) {
  return (
    <aside className="fixed inset-0 z-40 flex w-[248px] flex-col border-r border-line bg-white px-4 py-5 max-h-screen overflow-y-scroll no-scrollbar">
      <Link href="/" className="mb-8 flex items-center gap-3 px-2">
        <span className="grid h-9 w-9 place-items-center text-xl rounded-xl bg-ink text-white">
          ▦
        </span>
        <span className="font-display text-[25px] tracking-tight">
          tandemtrail<span className="text-teal">.</span>
        </span>
      </Link>

      <div className="mb-6 rounded-xl border border-line p-3">
        <div className="flex items-center gap-2.5">
          <div className="avatar rounded-lg">NS</div>
          <div>
            <p className="text-sm font-semibold">Northstar Studio</p>
            <p className="text-xs muted">Free workspace</p>
          </div>
        </div>
      </div>

      <p className="mb-2 px-3 text-xs font-semibold muted">WORKSPACE</p>

      <nav className="space-y-1">
        <NavLink action={action} href="/">
          <span className="w-5 text-center text-xl">▦</span>
          Overview
        </NavLink>

        <NavLink action={action} href="/projects">
          <span className="w-5 text-center text-xl">❖</span>
          Projects
          <span className="ml-auto">8</span>
        </NavLink>

        <NavLink action={action} href="/my-tasks">
          <span className="w-5 text-center text-lg">☷</span>
          My Tasks
        </NavLink>

        <NavLink action={action} href="/clients">
          <span className="w-5 text-center">💼︎</span>
          Clients
        </NavLink>

        <NavLink action={action} href="/invoices">
          <span className="w-5 text-center text-xl">▤</span>
          Invoices
        </NavLink>
      </nav>

      <p className="mb-2 mt-7 px-3 text-xs font-semibold muted">MANAGE</p>

      <nav className="space-y-1">
        <NavLink action={action} href="/calendar">
          <span className="w-5 text-center">📅︎</span>
          Calendar
        </NavLink>

        <NavLink action={action} href="/files">
          <span className="w-5 text-center">📄︎</span>
          Files
        </NavLink>

        <NavLink action={action} href="/team">
          <span className="w-5 text-center">👥︎</span>
          Team
        </NavLink>

        <NavLink action={action} href="/settings">
          <span className="w-5 text-center text-xl">⚙</span>
          Settings
        </NavLink>
      </nav>

      <div className="mt-7">
        <div className="mb-4 rounded-xl bg-[#edf4f3] p-3.5">
          <p className="font-display text-lg">A little more room to work.</p>
          <p className="mt-1 text-xs leading-5 muted">
            Invite your team and keep every project in view.
          </p>
          <button
            className="mt-3 text-sm font-semibold text-teal cursor-pointer"
            data-toast="Invite link copied"
          >
            Invite a teammate ↗
          </button>
        </div>

        <div className="flex items-center gap-3 border-t border-line px-2 pt-4">
          <div className="avatar">AA</div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">Alex Adeyiga</p>
            <p className="truncate text-xs muted">alex@northstar.studio</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
