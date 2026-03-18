"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/dashboard-shell";

type MaterialFormState = {
  materialName: string;
  circleSize: string;
  quantity: string;
  supplier: string;
  warehouseLocation: string;
  arrivalDate: string;
};

export default function MaterialPage() {
  const router = useRouter();
  const [form, setForm] = useState<MaterialFormState>({
    materialName: "",
    circleSize: "",
    quantity: "",
    supplier: "",
    warehouseLocation: "",
    arrivalDate: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = window.localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  const handleChange =
    (field: keyof MaterialFormState) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const resetMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetMessages();

    if (
      !form.materialName ||
      !form.circleSize ||
      !form.quantity ||
      !form.supplier ||
      !form.warehouseLocation ||
      !form.arrivalDate
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    const quantityNumber = Number(form.quantity);
    if (Number.isNaN(quantityNumber) || quantityNumber <= 0) {
      setError("Quantity must be a positive number.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("http://localhost:5000/api/material/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          materialName: form.materialName,
          circleSize: form.circleSize,
          quantity: quantityNumber,
          supplier: form.supplier,
          warehouseLocation: form.warehouseLocation,
          arrivalDate: form.arrivalDate,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        const message =
          typeof data?.message === "string"
            ? data.message
            : "Unable to save material. Please try again.";
        setError(message);
        setIsSubmitting(false);
        return;
      }

      setSuccess("Material saved successfully.");
      setForm({
        materialName: "",
        circleSize: "",
        quantity: "",
        supplier: "",
        warehouseLocation: "",
        arrivalDate: "",
      });
    } catch (err) {
      setError("Unable to reach the server. Please try again shortly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-4">
      <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/70 sm:p-6">
        <header className="mb-4 sm:mb-5">
          <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
            Material Arrival
          </h2>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Register new raw material arrivals so they can be tracked through
            warehouse storage and production.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-700">
                Material Name<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.materialName}
                onChange={handleChange("materialName")}
                className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                placeholder="Steel Circle"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-700">
                Circle Size<span className="text-red-500">*</span>
              </label>
              <select
                value={form.circleSize}
                onChange={handleChange("circleSize")}
                className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
              >
                <option value="">Select size</option>
                <option value="6 inch">6 inch</option>
                <option value="8 inch">8 inch</option>
                <option value="9 inch">9 inch</option>
                <option value="10 inch">10 inch</option>
                <option value="12 inch">12 inch</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-700">
                Quantity<span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                value={form.quantity}
                onChange={handleChange("quantity")}
                className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                placeholder="0.00"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-700">
                Supplier<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.supplier}
                onChange={handleChange("supplier")}
                className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                placeholder="Supplier name"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-700">
                Warehouse Location<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.warehouseLocation}
                onChange={handleChange("warehouseLocation")}
                className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                placeholder="Warehouse A - Bay 1"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-gray-700">
                Arrival Date<span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={form.arrivalDate}
                onChange={handleChange("arrivalDate")}
                className="block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>
          </div>

          {error ? (
            <p className="text-xs text-red-500" role="alert">
              {error}
            </p>
          ) : null}
          {success ? (
            <p className="text-xs text-emerald-600" role="status">
              {success}
            </p>
          ) : null}

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-50 disabled:cursor-not-allowed disabled:bg-indigo-400 md:w-auto"
            >
              {isSubmitting ? "Saving..." : "Submit Material"}
            </button>
          </div>
        </form>
      </section>
      </div>
    </DashboardShell>
  );
}

