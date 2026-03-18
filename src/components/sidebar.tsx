"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/components/nav-config";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-slate-800/60 bg-slate-900 px-4 py-6 shadow-xl shadow-slate-900/40 md:flex md:flex-col">
      <div className="mb-8 px-2 text-center">
        <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Inventory
        </span>
        <h1 className="mt-1 text-lg font-semibold tracking-tight text-slate-50">
          Operations Center
        </h1>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-indigo-600 text-slate-50 shadow-md shadow-indigo-900/40"
                  : "text-slate-200 hover:bg-slate-800 hover:text-white",
              ].join(" ")}
              aria-current={active ? "page" : undefined}
            >
              <span
                className={[
                  "flex h-7 w-7 items-center justify-center rounded-md bg-slate-900/60 text-slate-300 ring-1 ring-slate-700/60 transition-colors",
                  active ? "bg-indigo-500 text-white ring-indigo-300/70" : "",
                ].join(" ")}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-500">
        <p>v0.1 · Inventory dashboard</p>
      </div>
    </aside>
  );
}


