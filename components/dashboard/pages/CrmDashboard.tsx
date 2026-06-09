"use client";
import ApexChart from "@/components/dashboard/ui/ApexChart";
import DashboardPageHeader from "@/components/dashboard/ui/DashboardPageHeader";
import CardMenu from "@/components/dashboard/ui/CardMenu";

function useTailwindColor(cls: string, prop: string): string {
  if (typeof window === "undefined") return "#6366f1";
  const el = document.createElement("div");
  el.className = cls;
  el.style.cssText = "position:absolute;visibility:hidden";
  document.body.appendChild(el);
  const color = getComputedStyle(el).getPropertyValue(prop).trim();
  document.body.removeChild(el);
  return color || "#6366f1";
}

type CircleProgressProps = { value: number; color: string };

function CircleProgress({ value, color }: CircleProgressProps) {
  const dash = value;
  return (
    <div className="relative" style={{ width: 72, height: 72 }}>
      <svg width="72" height="72" viewBox="0 0 36 36">
        <path fill="none" stroke="currentColor" strokeWidth="2" className={`${color}/20`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={color}
          strokeDasharray={`${dash}, 100`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
      </svg>
      <div className="absolute w-full h-full left-0 top-0 flex items-center justify-center">
        <span className="text-sm">{value}%</span>
      </div>
    </div>
  );
}

type SalesTargetRowProps = { country: string; amount: string; pct: number };

function SalesTargetRow({ country, amount, pct }: SalesTargetRowProps) {
  return (
    <li className="px-4 py-3 flex items-center">
      <div className="flex flex-col shrink-0 mr-4">
        <span className="shrink-0 text-sm mb-1 text-gray-400">{country}</span>
        <span className="shrink-0 font-semibold">{amount}</span>
      </div>
      <div className="progress mx-2 p-1 flex-grow rounded-md bg-primary-500/10">
        <div className="progress-bar bg-primary-500 rounded-md px-4 py-0.5 leading-[1] text-white" style={{ width: `${pct}%` }}>
          <small>{pct}%</small>
        </div>
      </div>
    </li>
  );
}

const TODO_ITEMS = [
  { id: 0, text: "Design a CRM Landing page", done: false },
  { id: 1, text: "Add New Checkboxes with All Theme Colors", done: false },
  { id: 2, text: "Update dashboard charts with Apexcharts", done: false },
  { id: 4, text: "Add New Widgets for Future Use", done: true },
  { id: 5, text: "Add new emails compaign", done: true },
];

export default function CrmDashboard() {
  const primary = useTailwindColor("text-primary-500", "color");
  const warning = useTailwindColor("text-warning-500", "color");
  const success = useTailwindColor("text-success-500", "color");
  const gray = useTailwindColor("text-gray-400", "color");

  const engagementOptions = {
    colors: [primary, warning],
    series: [
      { name: "New Visitors", data: [144, 155, 187, 156, 261, 247, 163] },
      { name: "Returning Visitors", data: [56, 65, 83, 98, 87, 67, 63] },
    ],
    chart: { type: "bar" as const, height: 350, fontFamily: "inherit", toolbar: { show: false }, zoom: { enabled: false } },
    dataLabels: { enabled: false },
    stroke: { width: 0, curve: "smooth" as const },
    grid: { strokeDashArray: 2, padding: { top: 0, bottom: 0, right: 20 }, xaxis: { lines: { show: true } }, yaxis: { lines: { show: false } } },
    labels: ["Mon", "Tue", "Wed", "Thr", "Fri", "Sat", "Sun"],
    yaxis: { labels: { show: true } },
    xaxis: { tickAmount: 6, labels: { show: true, rotate: 0 }, tooltip: { enabled: false }, axisTicks: { show: false }, axisBorder: { show: false } },
    tooltip: { shared: true, intersect: false },
    plotOptions: { bar: { borderRadius: 1, borderRadiusApplication: "around" as const, columnWidth: "40%" } },
  };

  const campaignsOptions = {
    colors: [primary, warning, success],
    series: [44, 55, 67],
    chart: { height: 280, type: "radialBar" as const, fontFamily: "inherit" },
    plotOptions: {
      radialBar: {
        dataLabels: {
          name: { offsetY: -10, color: gray },
          value: { fontSize: "14px", offsetY: -2, show: true, fontWeight: "700" },
          total: { show: true, label: "Total Campaigns", fontSize: "12px", formatter: () => "249" },
        },
      },
    },
    labels: ["Sent", "Reached", "Opened"],
  };

  const adsClickOptions = {
    colors: [primary, success],
    series: [
      { name: "Views", data: [3831, 2740, 2628, 3651, 2342, 3109, 6740] },
      { name: "Clicks", data: [181, 132, 445, 32, 234, 352, 441] },
    ],
    chart: { height: 350, type: "line" as const, fontFamily: "inherit", zoom: { enabled: false }, toolbar: { show: false } },
    dataLabels: { enabled: false },
    stroke: { curve: "straight" as const, width: 2 },
    labels: ["Mon", "Tue", "Wed", "Thr", "Fri", "Sat", "Sun"],
    yaxis: { labels: { show: true, offsetX: 6 } },
    xaxis: { tickAmount: 6, labels: { show: true, rotate: 0 }, tooltip: { enabled: false }, axisTicks: { show: false }, axisBorder: { show: false } },
  };

  const sparklineOptions = {
    colors: [primary],
    series: [{ name: "New Contacts", data: [50, 41, 29, 41, 69, 52, 69] }],
    chart: { height: 90, type: "bar" as const, fontFamily: "inherit", sparkline: { enabled: true }, zoom: { enabled: false } },
    stroke: { curve: "smooth" as const, width: 0 },
    grid: { padding: { top: 10, bottom: 10, left: 10, right: 10 } },
    dataLabels: { enabled: false },
    tooltip: { enabled: true },
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <DashboardPageHeader title="Welcome Back! John 🤗" subtitle="Your CRM dashboard" />

      <div className="content px-4 lg:px-6 xl:px-12 pb-8">
        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* New Leads */}
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-4 flex items-center">
            <div className="shrink-0 mr-4 lg:mr-6">
              <CircleProgress value={79} color="text-primary-500" />
            </div>
            <div className="flex-grow">
              <h5 className="mb-1 text-2xl font-semibold">4562</h5>
              <p className="text-gray-600 dark:text-gray-300 mb-3">New Leads</p>
              <span className="flex text-sm items-center">
                <span className="flex items-center text-success-500"><span className="icon-[tabler--arrow-up-right] me-1" />169%</span>
                <span className="ps-1 text-gray-400">vs last period</span>
              </span>
            </div>
          </div>

          {/* Lead Conversion Rate */}
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-4 flex items-center">
            <div className="shrink-0 mr-4 lg:mr-6">
              <CircleProgress value={74} color="text-success-500" />
            </div>
            <div className="flex-grow">
              <h5 className="mb-1 text-2xl font-semibold">74%</h5>
              <p className="text-gray-600 dark:text-gray-300 mb-3">Lead Conversion Rate</p>
              <span className="flex text-sm items-center">
                <span className="flex items-center text-success-500"><span className="icon-[tabler--arrow-up-right] me-1" />165%</span>
                <span className="ps-1 text-gray-400">vs last period</span>
              </span>
            </div>
          </div>

          {/* New Contacts */}
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-4 flex items-center">
            <div className="flex-grow pr-4">
              <h5 className="mb-1 text-2xl font-semibold">742</h5>
              <p className="text-gray-600 dark:text-gray-300 mb-3">New Contacts</p>
              <span className="flex text-sm items-center">
                <span className="flex items-center text-success-500"><span className="icon-[tabler--arrow-up-right] me-1" />47%</span>
                <span className="ps-1 text-gray-400">vs last period</span>
              </span>
            </div>
            <div className="w-24">
              <ApexChart options={sparklineOptions} />
            </div>
          </div>
        </div>

        {/* Engagement + Campaigns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg">
            <div className="flex px-4 pt-4 items-center justify-between">
              <h5 className="text-lg font-semibold flex-grow">Visitors Engagement</h5>
              <CardMenu />
            </div>
            <div className="overflow-hidden">
              <ApexChart options={engagementOptions} />
            </div>
          </div>

          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg">
            <div className="flex px-4 pt-4 items-center justify-between">
              <div className="flex-grow">
                <h5 className="text-lg font-semibold">Campaigns Overview</h5>
                <p className="text-gray-400">Sent, reach and opened campaigns</p>
              </div>
              <CardMenu />
            </div>
            <ApexChart options={campaignsOptions} />
            <div className="flex items-center pb-4">
              {[
                { label: "Opened", value: "543", color: "bg-success-500" },
                { label: "Reached", value: "287", color: "bg-warning-500" },
                { label: "Sent", value: "476", color: "bg-primary-500" },
              ].map((item) => (
                <div key={item.label} className="flex-grow text-center">
                  <span className={`block mx-auto w-3 h-3 rounded-full ${item.color} mb-1`} />
                  <small>{item.label}</small>
                  <h6 className="font-semibold">{item.value}</h6>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ads Overview */}
        <div className="grid grid-cols-1 gap-4 mb-4">
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg">
            <div className="flex px-4 pt-4 items-center justify-between">
              <h5 className="text-lg font-semibold flex-grow">Ads Overview</h5>
              <CardMenu />
            </div>
            <div className="overflow-hidden">
              <ApexChart options={adsClickOptions} />
            </div>
          </div>
        </div>

        {/* Sales Target + Todo */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg">
            <div className="flex px-4 py-3 items-center justify-between">
              <div className="flex-grow">
                <h5 className="text-lg font-semibold">Sales Target</h5>
                <p className="text-gray-400">Country-wise sales target overview</p>
              </div>
              <CardMenu />
            </div>
            <div className="border-t border-gray-100 dark:border-gray-800">
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                <SalesTargetRow country="India" amount="$200K" pct={74} />
                <SalesTargetRow country="USA" amount="$300K" pct={69} />
                <SalesTargetRow country="Germany" amount="$150K" pct={61} />
                <SalesTargetRow country="Japan" amount="$125K" pct={54} />
              </ul>
            </div>
          </div>

          {/* Todo */}
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg">
            <div className="px-4 py-3 flex items-center justify-between">
              <h5 className="mb-0 text-lg font-semibold">Todo</h5>
              <a href="#!" className="text-primary-500 dark:text-white border-b border-dashed hover:text-current">View All</a>
            </div>
            <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-800">
              <div className="border-t border-gray-100 dark:border-gray-800 px-4 py-3">
                <h6 className="mb-0">Today&apos;s Pending Tasks</h6>
              </div>
              {TODO_ITEMS.map((item) => (
                <div key={item.id} className="px-4 py-3">
                  <div className="flex items-center">
                    <input
                      className="form-checkbox peer !rounded-full before:!rounded-full after:!rounded-full"
                      type="checkbox"
                      id={`todo-${item.id}`}
                      defaultChecked={item.done}
                    />
                    <label
                      className="cursor-pointer ml-2 peer-checked:line-through"
                      htmlFor={`todo-${item.id}`}
                    >
                      {item.text}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
