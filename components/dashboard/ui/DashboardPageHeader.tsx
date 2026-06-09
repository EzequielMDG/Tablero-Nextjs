"use client";
import { useEffect, useRef } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

type Props = {
  title: string;
  subtitle?: string;
};

export default function DashboardPageHeader({ title, subtitle }: Props) {
  const dateRangeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!dateRangeRef.current) return;
    const today = new Date();
    const lastWeek = new Date();
    lastWeek.setDate(today.getDate() - 7);
    const fp = flatpickr(dateRangeRef.current, {
      mode: "range",
      dateFormat: "d M y",
      defaultDate: [lastWeek, today],
    });
    return () => fp.destroy();
  }, []);

  return (
    <div className="px-4 lg:px-6 xl:px-12 py-4 lg:py-6">
      <div className="flex flex-col md:items-center md:flex-row gap-4">
        <div className="flex-grow">
          <h4 className="text-2xl font-semibold">{title}</h4>
          {subtitle && <p className="text-gray-400">{subtitle}</p>}
        </div>
        <div className="shrink-0 hidden md:block">
          <a href="#!" className="btn btn-info !inline-flex items-center justify-center">
            <span className="icon-[tabler--wand] text-lg me-1" />
            Add Widget
          </a>
        </div>
        <div className="shrink-0 relative inline-flex items-center shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-md">
          <span className="shrink-0 opacity-50 pointer-events-none absolute start-0 top-0 w-8 h-full flex items-center justify-center">
            <span className="icon-[tabler--calendar-week]" />
          </span>
          <input
            ref={dateRangeRef}
            type="text"
            className="ps-8 w-46 text-sm py-2 bg-transparent border-0 focus:outline-none"
            readOnly
          />
        </div>
      </div>
    </div>
  );
}
