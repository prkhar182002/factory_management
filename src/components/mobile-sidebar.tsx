"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/components/nav-config";

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  const pathname = usePathname();

  return (
    <div
      className={[
        "fixed inset-0 z-40 flex md:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <div
        className={[
          "fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        className={[
          "relative flex w-72 max-w-full flex-col border-r border-slate-800/60 bg-slate-900 shadow-2xl shadow-slate-950/60 transition-transform duration-200 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        <div className="px-4 pt-4 pb-2 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Inventory
          </p>
          <p className="mt-1 text-base font-semibold text-slate-50">
            Operations Center
          </p>
        </div>

        <div className="h-full overflow-y-auto px-4 pb-6 pt-1.5">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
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
                      active
                        ? "bg-indigo-500 text-white ring-indigo-300/70"
                        : "",
                    ].join(" ")}
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}


