type ComingSoonProps = {
  title: string;
};

export function ComingSoon({ title }: ComingSoonProps) {
  return (
    <section className="flex h-full flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center shadow-md shadow-slate-200/80 sm:px-10">
      <div className="mx-auto max-w-xl space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {title}
        </h1>
        <p className="text-sm text-gray-600 sm:text-base">
          This module is under development. We&apos;re designing a streamlined
          workflow for your inventory operations. Check back soon.
        </p>
      </div>
    </section>
  );
}

