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

type StatCardProps = {
  icon: string;
  value: string;
  label: string;
  change: string;
  up: boolean;
};

function StatCard({ icon, value, label, change, up }: StatCardProps) {
  return (
    <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-4 text-center">
      <div className="w-10 h-10 mb-4 flex mx-auto relative">
        <div className="w-6 h-6 rounded-lg rotate-[25deg] bg-primary-500/20 absolute bottom-0 left-0" />
        <div className="w-8 h-8 ml-auto flex items-center justify-center rounded-lg bg-primary-500 text-white">
          <span className={`icon-[${icon}] text-xl`} />
        </div>
      </div>
      <h5 className="mb-2 text-2xl font-semibold">{value}</h5>
      <p className="text-gray-600 dark:text-gray-300 mb-4">{label}</p>
      <span className="flex text-sm justify-center items-center">
        <span className={`flex items-center ${up ? "text-success-500" : "text-danger-500"}`}>
          <span className={`icon-[tabler--arrow-${up ? "up" : "down"}-right] me-1`} />
          {change}
        </span>
        <span className="ps-1 text-gray-400">vs last period</span>
      </span>
    </div>
  );
}

type SocialRowProps = { network: string; visitors: string; pct: number; color: string };

function SocialRow({ network, visitors, pct, color }: SocialRowProps) {
  return (
    <tr>
      <td className="px-4 py-3">{network}</td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-between">
          {visitors}
          <div className={`h-1 flex-grow ml-4 ${color}/20 rounded-full overflow-hidden`}>
            <div className={`${color} h-1`} style={{ width: `${pct}%` }} />
          </div>
        </div>
      </td>
    </tr>
  );
}

export default function AnalyticsDashboard() {
  const primary = useTailwindColor("text-primary-500", "color");
  const warning = useTailwindColor("text-warning-500", "color");

  const visitorsChartOptions = {
    colors: [primary, warning],
    series: [
      { name: "Direct", type: "column", data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30, 23, 11, 22, 27, 13, 44, 22, 30, 23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30] },
      { name: "Ads", type: "line", data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39, 30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 36, 30, 45, 35, 64, 52, 59, 36, 39] },
    ],
    chart: { height: 350, type: "line" as const, stacked: false, fontFamily: "inherit", zoom: { enabled: false }, toolbar: { show: false } },
    stroke: { width: [0, 3], curve: "smooth" as const },
    plotOptions: { bar: { columnWidth: "60%", borderRadius: 4 } },
    fill: { opacity: [0.85, 0.25, 1], gradient: { inverseColors: false, shade: "light", type: "vertical", opacityFrom: 0, opacityTo: 0.5, stops: [0, 100, 100, 100] } },
    labels: ["Jan 1","Jan 2","Jan 3","Jan 4","Jan 5","Jan 6","Jan 7","Jan 8","Jan 9","Jan 10","Jan 11","Jan 12","Jan 13","Jan 14","Jan 15","Jan 16","Jan 17","Jan 18","Jan 19","Jan 20","Jan 21","Jan 22","Jan 23","Jan 24","Jan 25","Jan 26","Jan 27","Jan 28","Jan 29","Jan 30"],
    markers: { strokeWidth: 2, strokeOpacity: 1 },
    xaxis: { type: "category" as const, tickAmount: 6, labels: { show: true, rotate: 0 }, tooltip: { enabled: false }, axisBorder: { show: false }, axisTicks: { show: false } },
    yaxis: { min: 0, labels: { offsetX: 6 }, axisBorder: { show: false }, axisTicks: { show: false } },
    tooltip: { shared: true, intersect: false, y: { formatter: (y: number) => typeof y !== "undefined" ? `${y.toFixed(0)} visitors` : String(y) } },
    grid: { strokeDashArray: 4, padding: { left: 24, right: 24, bottom: 10, top: 0 } },
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <DashboardPageHeader title="Welcome Back! John 🤗" />

      <div className="content px-4 lg:px-6 xl:px-12 pb-8">
        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <StatCard icon="tabler--users" value="8.7M" label="Total Visitors" change="169%" up />
          <StatCard icon="tabler--basket-dollar" value="$591.029k" label="Total Earnings" change="169%" up />
          <StatCard icon="tabler--users" value="4.5k" label="New Users" change="2%" up={false} />
        </div>

        {/* Visitors chart */}
        <div className="grid grid-cols-1 gap-4 mb-4">
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg">
            <div className="flex px-4 pt-4 items-center justify-between">
              <h5 className="text-lg font-semibold flex-grow">Visitors</h5>
              <CardMenu />
            </div>
            <div className="overflow-hidden">
              <ApexChart options={visitorsChartOptions} />
            </div>
          </div>
        </div>

        {/* Pages + Social */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Most visited pages */}
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg overflow-hidden">
            <div className="flex px-4 py-3 justify-between items-center">
              <h5 className="flex-grow pr-3 truncate text-lg font-semibold">Most visited pages</h5>
            </div>
            <div className="overflow-x-auto">
              <table className="border-collapse w-full text-nowrap">
                <thead className="text-sm text-left bg-gray-50 dark:bg-black text-gray-400 dark:text-gray-500">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Page</th>
                    <th className="py-3 px-4 font-semibold">Visitors</th>
                    <th className="py-3 px-4 font-semibold">Unique visitors</th>
                    <th className="py-3 px-4 font-semibold text-end">Bounce rate</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { page: "/app/widgets.html", visitors: "13842", unique: "2514", bounce: "23%", up: true },
                    { page: "/app/analytics.html", visitors: "9514", unique: "1912", bounce: "13%", up: true },
                    { page: "/app/index.html", visitors: "8412", unique: "1245", bounce: "4%", up: false },
                    { page: "/app/e-commerce.html", visitors: "6239", unique: "458", bounce: "8%", up: true },
                  ].map((row) => (
                    <tr key={row.page}>
                      <td className="px-4 py-3">{row.page}</td>
                      <td className="px-4 py-3">{row.visitors}</td>
                      <td className="px-4 py-3">{row.unique}</td>
                      <td className="px-4 py-3 flex items-center justify-end">
                        {row.bounce}
                        <span className={`icon-[tabler--arrow-${row.up ? "up" : "down"}-right] ms-1 ${row.up ? "text-success-500" : "text-danger-500"}`} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Social media traffic */}
          <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg overflow-hidden">
            <div className="py-3 px-4">
              <h5 className="mb-0 text-lg font-semibold">Social media traffic</h5>
            </div>
            <table className="mb-0 w-full border-collapse">
              <thead className="text-sm bg-gray-50 dark:bg-black text-left text-gray-400 dark:text-gray-500">
                <tr>
                  <th className="py-3 px-4 font-semibold">Network</th>
                  <th className="py-3 px-4 font-semibold">Visitors</th>
                </tr>
              </thead>
              <tbody>
                <SocialRow network="Instagram" visitors="654,078" pct={70} color="bg-pink-500" />
                <SocialRow network="Facebook" visitors="214,587" pct={53} color="bg-blue-500" />
                <SocialRow network="Twitter" visitors="123,478" pct={47} color="bg-primary-500" />
                <SocialRow network="LinkedIn" visitors="012,878" pct={27} color="bg-info-500" />
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
