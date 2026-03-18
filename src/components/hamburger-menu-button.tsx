"use client";

type HamburgerMenuButtonProps = {
  onClick?: () => void;
};

export function HamburgerMenuButton({ onClick }: HamburgerMenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center rounded-md border border-zinc-200 bg-white px-2.5 py-2 text-zinc-700 shadow-sm transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      aria-label="Open navigation menu"
    >
      <span className="sr-only">Open navigation menu</span>
      <span className="flex flex-col gap-0.5">
        <span className="block h-0.5 w-4 rounded-full bg-current" />
        <span className="block h-0.5 w-3 rounded-full bg-current" />
        <span className="block h-0.5 w-2.5 rounded-full bg-current" />
      </span>
    </button>
  );
}

