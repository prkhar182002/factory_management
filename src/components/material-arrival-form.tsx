"use client";

import { useMemo, useState } from "react";

export type MaterialArrivalFormValues = {
  circle_size: string;
  bender: string;
  arrival_date: string;
  warehouse: string;
  quantity: number | "";
};

type MaterialArrivalFormProps = {
  onSubmit: (values: MaterialArrivalFormValues, batchNumber: string) => void;
};

const circleSizeOptions = [
  "6 inch",
  "8 inch",
  "9 inch",
  "10 inch",
  "12 inch",
] as const;
const benderOptions = ["Bender A", "Bender B", "Bender C"] as const;
const warehouseOptions = ["Warehouse A", "Warehouse B", "Warehouse C"] as const;

export function MaterialArrivalForm({ onSubmit }: MaterialArrivalFormProps) {
  const [values, setValues] = useState<MaterialArrivalFormValues>({
    circle_size: "",
    bender: "",
    arrival_date: "",
    warehouse: "",
    quantity: "",
  });
  const [touched, setTouched] = useState<Record<keyof MaterialArrivalFormValues, boolean>>({
    circle_size: false,
    bender: false,
    arrival_date: false,
    warehouse: false,
    quantity: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof MaterialArrivalFormValues, string>> = {};
    if (!values.circle_size) e.circle_size = "Circle size is required.";
    if (!values.bender) e.bender = "Bender is required.";
    if (!values.arrival_date) e.arrival_date = "Arrival date is required.";
    if (!values.warehouse) e.warehouse = "Warehouse is required.";
    if (values.quantity === "" || values.quantity === 0) {
      e.quantity = "Quantity must be greater than zero.";
    }
    return e;
  }, [values]);

  const isValid = Object.keys(errors).length === 0;

  const handleChange =
    (field: keyof MaterialArrivalFormValues) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setValues((prev) => ({
        ...prev,
        [field]:
          field === "quantity"
            ? value === ""
              ? ""
              : Number(value)
            : value,
      }));
    };

  const handleBlur = (field: keyof MaterialArrivalFormValues) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const generateBatchNumber = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `BATCH-${y}${m}${d}-${Math.floor(Math.random() * 900 + 100)}`;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({
      circle_size: true,
      bender: true,
      arrival_date: true,
      warehouse: true,
      quantity: true,
    });

    if (!isValid) return;

    setIsSubmitting(true);
    const batchNumber = generateBatchNumber();

    onSubmit(values, batchNumber);

    setValues({
      circle_size: "",
      bender: "",
      arrival_date: todayIso,
      warehouse: "",
      quantity: "",
    });
    setSuccessMessage("Material arrival registered successfully.");
    setIsSubmitting(false);

    const timeout = setTimeout(() => setSuccessMessage(null), 3000);
    return () => clearTimeout(timeout);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Circle Size<span className="text-red-500">*</span>
          </label>
          <select
            value={values.circle_size}
            onChange={handleChange("circle_size")}
            onBlur={handleBlur("circle_size")}
            className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="">Select size</option>
            {circleSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          {touched.circle_size && errors.circle_size ? (
            <p className="text-xs text-red-500">{errors.circle_size}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Bender<span className="text-red-500">*</span>
          </label>
          <select
            value={values.bender}
            onChange={handleChange("bender")}
            onBlur={handleBlur("bender")}
            className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="">Select bender</option>
            {benderOptions.map((bender) => (
              <option key={bender} value={bender}>
                {bender}
              </option>
            ))}
          </select>
          {touched.bender && errors.bender ? (
            <p className="text-xs text-red-500">{errors.bender}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Arrival Date<span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={values.arrival_date}
            onChange={handleChange("arrival_date")}
            onBlur={handleBlur("arrival_date")}
            max={todayIso}
            className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          />
          {touched.arrival_date && errors.arrival_date ? (
            <p className="text-xs text-red-500">{errors.arrival_date}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Warehouse<span className="text-red-500">*</span>
          </label>
          <select
            value={values.warehouse}
            onChange={handleChange("warehouse")}
            onBlur={handleBlur("warehouse")}
            className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          >
            <option value="">Select warehouse</option>
            {warehouseOptions.map((warehouse) => (
              <option key={warehouse} value={warehouse}>
                {warehouse}
              </option>
            ))}
          </select>
          {touched.warehouse && errors.warehouse ? (
            <p className="text-xs text-red-500">{errors.warehouse}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-gray-700">
            Quantity (tons)<span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min={0}
            step="0.01"
            value={values.quantity === "" ? "" : values.quantity}
            onChange={handleChange("quantity")}
            onBlur={handleBlur("quantity")}
            className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
          />
          {touched.quantity && errors.quantity ? (
            <p className="text-xs text-red-500">{errors.quantity}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-3 pt-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="inline-flex h-2 w-2 rounded-full bg-indigo-500" />
          <span>Batch number will be generated automatically.</span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 disabled:cursor-not-allowed disabled:bg-indigo-400"
        >
          {isSubmitting ? "Saving..." : "Register Arrival"}
        </button>
      </div>

      {successMessage ? (
        <p className="pt-1 text-xs text-emerald-600">{successMessage}</p>
      ) : null}
    </form>
  );
}

