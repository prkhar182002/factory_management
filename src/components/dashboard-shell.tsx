"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useMemo, useState } from "react";
import { Header } from "./header";
import { MobileSidebar } from "./mobile-sidebar";
import { Sidebar } from "./sidebar";

type DashboardShellProps = {
  children: ReactNode;
};

const routeTitles: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/material-arrival": "Material Arrival",
  "/fifo-tracing": "FIFO Tracing",
  "/polishing-stage": "Polishing Stage",
};

export function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const title = useMemo(() => {
    if (!pathname) return "Dashboard";
    return routeTitles[pathname] ?? "Dashboard";
  }, [pathname]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Sidebar />
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex min-h-screen flex-col md:pl-64">
        <Header title={title} onOpenMobileSidebar={() => setMobileOpen(true)} />

        <main className="flex-1 px-4 pb-8 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex h-full max-w-6xl flex-col gap-4">
            <section className="rounded-2xl border border-slate-100 bg-white p-4 shadow-md shadow-slate-200/80 sm:p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                    Inventory Control
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    Monitor material flow across arrival, FIFO, and polishing
                    stages.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-full bg-emerald-100 ring-2 ring-emerald-200/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_2px_rgba(16,185,129,0.6)]" />
                  </span>
                  Live environment · Healthy
                </div>
              </div>
            </section>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

