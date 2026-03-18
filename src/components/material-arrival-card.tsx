import type { ReactNode } from "react";

type MaterialArrivalCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function MaterialArrivalCard({
  title,
  description,
  children,
}: MaterialArrivalCardProps) {
  return (
    <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/70 sm:p-6">
      <header className="mb-4 flex flex-col gap-1 sm:mb-5 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              {description}
            </p>
          ) : null}
        </div>
      </header>
      {children}
    </section>
  );
}

