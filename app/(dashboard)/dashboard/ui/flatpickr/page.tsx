"use client";
import { useEffect, useRef } from "react";

function FlatpickrInput({ mode, defaultDate, placeholder }: { mode?: string; defaultDate?: string[]; placeholder: string }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    let fp: any;
    import("flatpickr").then(({ default: flatpickr }) => {
      fp = flatpickr(ref.current!, {
        altInput: true,
        altFormat: "F j, Y",
        dateFormat: "Y-m-d",
        ...(mode ? { mode: mode as any } : {}),
        ...(defaultDate ? { defaultDate } : {}),
      });
    });
    return () => fp?.destroy();
  }, [mode, defaultDate]);
  return <input ref={ref} type="text" placeholder={placeholder} className="form-input w-full" readOnly />;
}

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4 flex flex-col gap-4">{children}</div>
    </div>
  );
}

export default function FlatpickrPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Flatpickr</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Default Date Picker">
            <label className="form-label">Select a date</label>
            <FlatpickrInput placeholder="Select Date" />
          </UICard>

          <UICard title="Date Range Picker">
            <label className="form-label">Select date range</label>
            <FlatpickrInput mode="range" defaultDate={["2024-06-05", "2024-06-12"]} placeholder="Select Date Range" />
          </UICard>

          <UICard title="Multiple Dates">
            <label className="form-label">Select multiple dates</label>
            <FlatpickrInput mode="multiple" placeholder="Select Multiple Dates" />
          </UICard>

          <UICard title="With Min/Max Date">
            <label className="form-label">Limited date range</label>
            <FlatpickrInput placeholder="2024-01-01 to 2024-12-31" />
          </UICard>

        </div>
      </div>
    </div>
  );
}
