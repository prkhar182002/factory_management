type MaterialArrivalRecord = {
  circle_size: string;
  bender: string;
  arrival_date: string;
  warehouse: string;
  quantity: number;
  batch_number: string;
  created_at: string;
};

type MaterialArrivalTableProps = {
  records: MaterialArrivalRecord[];
};

export function MaterialArrivalTable({ records }: MaterialArrivalTableProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center">
        <p className="text-sm font-medium text-slate-700">
          No material arrivals recorded yet.
        </p>
        <p className="max-w-md text-xs text-slate-500">
          As you register incoming raw material, each batch will appear here so
          you can track FIFO usage and warehouse allocation.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-md shadow-slate-200/70">
      <div className="max-w-full overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="sticky left-0 z-10 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-500">
                Batch Number
              </th>
              <th className="px-4 py-3">Circle Size</th>
              <th className="px-4 py-3">Bender</th>
              <th className="px-4 py-3">Arrival Date</th>
              <th className="px-4 py-3">Warehouse</th>
              <th className="px-4 py-3 text-right">Quantity</th>
              <th className="px-4 py-3">Created At</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr
                key={record.batch_number + record.created_at}
                className="border-t border-slate-100 text-sm text-slate-700 odd:bg-white even:bg-slate-50/60"
              >
                <td className="sticky left-0 z-10 bg-inherit px-4 py-3 font-mono text-xs text-slate-800">
                  {record.batch_number}
                </td>
                <td className="px-4 py-3">{record.circle_size}</td>
                <td className="px-4 py-3">{record.bender}</td>
                <td className="px-4 py-3">
                  {new Date(record.arrival_date).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">{record.warehouse}</td>
                <td className="px-4 py-3 text-right">
                  {record.quantity.toLocaleString(undefined, {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">
                  {new Date(record.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

