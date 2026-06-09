"use client";
import { useEffect, useRef } from "react";
import ApexChart from "@/components/dashboard/ui/ApexChart";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

function useTailwindColor(cls: string, prop: string): string {
  if (typeof window === "undefined") return "#6366f1";
  const el = document.createElement("div");
  el.classList.add(...cls.split(" "));
  el.style.position = "absolute";
  el.style.visibility = "hidden";
  document.body.appendChild(el);
  const color = getComputedStyle(el).getPropertyValue(prop).trim();
  document.body.removeChild(el);
  return color || "#6366f1";
}

function useColors() {
  const primary = useTailwindColor("text-primary-500", "color");
  const warning = useTailwindColor("text-warning-500", "color");
  const success = useTailwindColor("text-success-500", "color");
  const info = useTailwindColor("text-info-500", "color");
  const gray = useTailwindColor("text-gray-400", "color");
  return { primary, warning, success, info, gray };
}

export default function EcommerceDashboard() {
  const dateRangeRef = useRef<HTMLInputElement>(null);
  const colors = useColors();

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

  const salesOverviewOptions = {
    colors: [colors.primary, colors.warning],
    series: [
      { name: "Direct", data: [144, 155, 187, 156, 261, 247, 163] },
      { name: "Ads", data: [76, 85, 101, 98, 87, 124, 91] },
    ],
    chart: { type: "bar" as const, height: 350, fontFamily: "inherit", toolbar: { show: false }, zoom: { enabled: false } },
    dataLabels: { enabled: false },
    stroke: { width: 0, curve: "smooth" as const },
    grid: { strokeDashArray: 2, padding: { top: 0, bottom: 0, right: 20 }, xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } },
    labels: ["Mon", "Tue", "Wed", "Thr", "Fri", "Sat", "Sun"],
    yaxis: { labels: { show: true } },
    xaxis: { tickAmount: 6, labels: { show: true, rotate: 0 }, tooltip: { enabled: false }, axisTicks: { show: false }, axisBorder: { show: false } },
    tooltip: { shared: true, intersect: false, y: { formatter: (val: number) => `${val} Products sold` } },
    plotOptions: { bar: { borderRadius: 1, borderRadiusApplication: "around" as const, columnWidth: "40%" } },
  };

  const sparkline1Options = {
    colors: [colors.primary],
    series: [{ name: "Sales", data: [50, 41, 29, 41, 69, 52, 69] }],
    chart: { height: 60, type: "line" as const, fontFamily: "inherit", sparkline: { enabled: true }, zoom: { enabled: false } },
    stroke: { curve: "smooth" as const, width: 2 },
    grid: { padding: { top: 10, bottom: 10, left: 10, right: 10 } },
    dataLabels: { enabled: false },
    tooltip: { enabled: true },
  };

  const sparkline2Options = {
    colors: [colors.success],
    series: [{ name: "Sales", data: [50, 41, 29, 41, 69, 52, 69] }],
    chart: { height: 60, type: "line" as const, fontFamily: "inherit", sparkline: { enabled: true }, zoom: { enabled: false } },
    stroke: { curve: "smooth" as const, width: 2 },
    grid: { padding: { top: 10, bottom: 10, left: 10, right: 10 } },
    dataLabels: { enabled: false },
    tooltip: { enabled: true },
  };

  const deviceAcquisitionOptions = {
    series: [60, 25, 15],
    chart: { type: "donut" as const, fontFamily: "inherit" },
    legend: { show: false },
    colors: [colors.primary, colors.info, colors.warning],
    labels: ["Smartphone", "Tablet", "Desktop"],
    dataLabels: { enabled: false, dropShadow: { enabled: false } },
    plotOptions: { pie: { expandOnClick: false, donut: { size: "15%" } } },
    tooltip: { y: { formatter: (val: number) => `${val}% acquisition` } },
  };

  const conversionRateOptions = {
    series: [32],
    chart: { type: "radialBar" as const, fontFamily: "inherit", offsetY: 0, sparkline: { enabled: true } },
    plotOptions: {
      radialBar: {
        startAngle: -90, endAngle: 90,
        track: { background: colors.gray, strokeWidth: "40%", margin: 10, dropShadow: { enabled: true, top: 2, left: 0, color: colors.gray, opacity: 0.2, blur: 2 } },
        dataLabels: { name: { show: false }, value: { offsetY: -9, fontSize: "1.5rem", fontWeight: "600", color: "currentColor" } },
      },
    },
    grid: { padding: { top: -10 } },
    fill: { type: "gradient", gradient: { shade: "dark", type: "vertical", gradientToColors: [colors.primary], stops: [0, 100] } },
    labels: ["Conversion Rate"],
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      {/* Page Header */}
      <div className="px-4 lg:px-6 xl:px-12 py-4 lg:py-6">
        <div className="flex flex-col md:items-center md:flex-row gap-4">
          <div className="flex-grow">
            <h4 className="text-2xl font-semibold">Welcome Back! John 🤗</h4>
            <p>Here is what&apos;s happening with your store.</p>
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
            <input ref={dateRangeRef} type="text" className="js-data-range ps-8 w-46 text-sm py-2 bg-transparent border-0 focus:outline-none" readOnly />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="content px-4 lg:px-6 xl:px-12 pb-8">
        {/* Row 1: Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg flex-col h-full">
            <div className="flex items-center flex-wrap -mx-2">
              <div className="w-2/4 px-2">
                <p className="mb-2">Total Sales</p>
                <h5 className="text-2xl mb-3 font-semibold">4.9k</h5>
                <span className="flex text-sm items-center text-success-500">
                  <span className="icon-[tabler--arrow-up-right] me-1" /><span>12%</span>
                </span>
              </div>
              <div className="w-2/4 px-2">
                <ApexChart options={sparkline1Options} />
              </div>
            </div>
          </div>

          <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg overflow-hidden flex-col h-full">
            <div className="flex flex-wrap items-center -mx-2">
              <div className="w-2/4 px-2">
                <p className="mb-2">Earnings</p>
                <h5 className="text-2xl mb-3 font-semibold">$498.265k</h5>
                <span className="flex text-sm items-center text-success-500">
                  <span className="icon-[tabler--arrow-up-right] me-1" /><span>9%</span>
                </span>
              </div>
              <div className="w-2/4 px-2">
                <ApexChart options={sparkline2Options} />
              </div>
            </div>
          </div>

          <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg overflow-hidden flex-col h-full">
            <div className="flex items-center">
              <div className="flex-grow">
                <p className="mb-2">Pending Orders</p>
                <h5 className="text-2xl mb-3 font-semibold">594</h5>
                <span className="flex text-sm items-center text-danger-500">
                  <span className="icon-[tabler--arrow-down-right] me-1" /><span>4%</span>
                </span>
              </div>
              <div className="shrink-0 ml-auto">
                <div className="relative" style={{ width: 72, height: 72 }}>
                  <svg className="progress-circle" width="72" height="72" viewBox="0 0 36 36">
                    <path fill="none" stroke="currentColor" strokeWidth="2" className="text-warning-500/20" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-warning-500" strokeDasharray="35, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div className="absolute w-full h-full left-0 top-0 flex items-center justify-center">
                    <span className="text-sm">35</span>%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Sales overview */}
        <div className="grid grid-cols-1 gap-4 mb-4">
          <div className="flex p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg flex-col h-full">
            <div className="flex items-center">
              <h5 className="text-lg font-semibold flex-grow">Sales Overview</h5>
              <div className="relative">
                <button className="hover:bg-primary-500 hover:text-white rounded-full w-8 h-8 inline-flex items-center justify-center" data-bs-toggle="dropdown">
                  <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
                </button>
                <div className="dropdown-menu min-w-40 py-2 mt-2 hidden [&.show]:block">
                  <a href="#!" className="dropdown-item">Action</a>
                  <a href="#!" className="dropdown-item">Another action</a>
                  <a href="#!" className="dropdown-item">Something else here</a>
                </div>
              </div>
            </div>
            <ApexChart options={salesOverviewOptions} />
          </div>
        </div>

        {/* Row 3: Customers, Device, Countries */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Customers Rate + Conversion */}
          <div className="flex flex-col h-full">
            <div className="p-4 shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden bg-white dark:bg-gray-900 rounded-lg mb-4">
              <h5 className="text-lg font-semibold mb-4">Customers Rate</h5>
              <h4 className="text-3xl font-semibold text-primary-500">684</h4>
              <p className="text-gray-400 text-sm mb-4">New customers</p>
              <div className="flex mb-3">
                <div className="h-2 rounded-l-xl bg-info-500" style={{ width: "57%" }} />
                <div className="h-2 rounded-r-xl bg-primary-500" style={{ width: "43%" }} />
              </div>
              <div className="flex items-center">
                <div className="flex-grow">
                  <h5 className="mb-0">57%</h5>
                  <span className="text-sm text-gray-400">First time buyers</span>
                </div>
                <div className="text-end">
                  <h5 className="mb-0">43%</h5>
                  <span className="text-sm text-gray-400">Returning</span>
                </div>
              </div>
            </div>
            <div className="bg-white shadow-card border border-gray-200 dark:border-gray-900 dark:bg-gray-900 rounded-lg">
              <div className="flex px-4 pt-4 items-center">
                <h5 className="text-lg font-semibold">Conversion Rate</h5>
                <span data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Visitors who bought atleast 1 product" className="ms-2 text-sm cursor-pointer w-4 h-4 flex items-center justify-center">
                  <span className="icon-[tabler--info-square-rounded]" />
                </span>
              </div>
              <div className="pb-4">
                <ApexChart options={conversionRateOptions} />
              </div>
            </div>
          </div>

          {/* Device Acquisition */}
          <div className="bg-white shadow-card border border-gray-200 dark:border-gray-900 dark:bg-gray-900 rounded-lg">
            <div className="px-4 pt-4">
              <h5 className="text-lg font-semibold flex-grow">Device Acquisition</h5>
            </div>
            <div className="pt-4">
              <div className="flex flex-col justify-center items-center">
                <div className="w-full mb-3 px-1">
                  <ApexChart options={deviceAcquisitionOptions} />
                </div>
                <div className="w-full">
                  <table className="border-collapse text-sm w-full">
                    <thead>
                      <tr className="bg-gray-100 dark:bg-black text-left">
                        <th className="text-sm text-gray-500 dark:text-gray-300 font-semibold px-3 py-3">Device</th>
                        <th className="text-sm text-gray-500 dark:text-gray-300 font-semibold px-3 py-3">Acquisition</th>
                        <th className="text-sm text-gray-500 dark:text-gray-300 font-semibold px-3 py-3">Visitors</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { label: "Smartphone", color: "bg-primary-500", pct: "60%", visitors: "65876" },
                        { label: "Tablet", color: "bg-info-500", pct: "25%", visitors: "25549" },
                        { label: "Desktop", color: "bg-warning-500", pct: "15%", visitors: "15136" },
                      ].map((row) => (
                        <tr key={row.label} className="border-t border-gray-200 dark:border-gray-900">
                          <td className="px-3 py-3">
                            <span className="flex items-center">
                              <span className={`w-1 h-1 rounded ${row.color} mr-2 block`} />{row.label}
                            </span>
                          </td>
                          <td className="px-3 py-3">{row.pct}</td>
                          <td className="px-3 py-3">{row.visitors}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Top Countries + Upgrade */}
          <div className="flex flex-col h-full">
            <div className="bg-white shadow-card dark:bg-gray-900 border border-gray-200 dark:border-gray-900 rounded-lg mb-4">
              <div className="flex py-4 px-3 justify-between items-center">
                <h5 className="text-lg font-semibold flex-grow">Top Countries</h5>
                <a href="#!" className="text-primary-500 border-b border-dashed hover:text-current">View All</a>
              </div>
              <table className="border-collapse w-full">
                <thead>
                  <tr className="bg-gray-50 border-t border-gray-200 dark:border-gray-900 dark:bg-gray-800 text-left">
                    <th className="text-sm text-gray-500 dark:text-gray-300 font-semibold px-3 py-3">Country</th>
                    <th className="text-sm text-end text-gray-500 dark:text-gray-300 font-semibold px-3 py-3">Sales</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "United States", flag: "/dashboard-img/flags/united-states.svg", sales: "$6857" },
                    { name: "India", flag: "/dashboard-img/flags/india.svg", sales: "$6312" },
                    { name: "South Africa", flag: "/dashboard-img/flags/south-africa.svg", sales: "$5987" },
                    { name: "Spain", flag: "/dashboard-img/flags/spain.svg", sales: "$5897" },
                    { name: "Italy", flag: "/dashboard-img/flags/italy.svg", sales: "$5344" },
                  ].map((c) => (
                    <tr key={c.name} className="border-t border-gray-200 dark:border-gray-900">
                      <td className="px-3 py-3">
                        <span className="flex items-center">
                          <span className="w-4 block mr-3"><img src={c.flag} className="w-full h-auto" alt="" /></span>
                          {c.name}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-end">{c.sales}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="shadow-card p-4 bg-gradient-to-tl from-success-500 to-primary-500 text-white rounded-lg">
              <h5 className="text-lg mb-3 !text-white font-semibold">Your free trail ends in 17 Days</h5>
              <a href="#!" className="btn btn-lg bg-white text-black">Upgrade to Pro</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
