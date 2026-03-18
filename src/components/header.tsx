"use client";

import type { ReactNode } from "react";
import { HamburgerMenuButton } from "./hamburger-menu-button";

type HeaderProps = {
  title: string;
  onOpenMobileSidebar?: () => void;
  actions?: ReactNode;
};

export function Header({ title, onOpenMobileSidebar, actions }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/70 bg-white/90 px-4 shadow-sm backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <div className="md:hidden">
          <HamburgerMenuButton onClick={onOpenMobileSidebar} />
        </div>
        <div>
          <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
            {title}
          </h2>
          <p className="hidden text-xs text-slate-500 sm:block">
            Production-ready inventory dashboard layout
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">{actions}</div>
    </header>
  );
}

