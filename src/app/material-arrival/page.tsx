"use client";

import { useState } from "react";
import { MaterialArrivalCard } from "@/components/material-arrival-card";
import {
  MaterialArrivalForm,
  type MaterialArrivalFormValues,
} from "@/components/material-arrival-form";
import { MaterialArrivalTable } from "@/components/material-arrival-table";

type MaterialArrivalRecord = MaterialArrivalFormValues & {
  batch_number: string;
  created_at: string;
};

export default function MaterialArrivalPage() {
  const [records, setRecords] = useState<MaterialArrivalRecord[]>([]);

  const handleAddRecord = (
    values: MaterialArrivalFormValues,
    batchNumber: string,
  ) => {
    const nowIso = new Date().toISOString();
    setRecords((prev) => [
      {
        ...values,
        quantity: values.quantity === "" ? 0 : values.quantity,
        batch_number: batchNumber,
        created_at: nowIso,
      },
      ...prev,
    ]);
  };

  return (
    <div className="flex flex-col gap-4">
      <MaterialArrivalCard
        title="Material Arrival"
        description="Register newly arrived steel circles before they enter warehouse storage. This data will power FIFO tracing and production planning."
      >
        <MaterialArrivalForm onSubmit={handleAddRecord} />
      </MaterialArrivalCard>

      <MaterialArrivalCard
        title="Recent Arrivals"
        description="Review incoming batches by arrival date and warehouse to prepare for FIFO material usage."
      >
        <MaterialArrivalTable records={records} />
      </MaterialArrivalCard>
    </div>
  );
}


