"use client";
import ApexChart from "@/components/dashboard/ui/ApexChart";

function getColor(cls: string): string {
  if (typeof window === "undefined") return "";
  const el = document.createElement("div");
  el.className = cls;
  el.style.cssText = "position:absolute;visibility:hidden";
  document.body.appendChild(el);
  const c = getComputedStyle(el).getPropertyValue("color").trim();
  document.body.removeChild(el);
  return c;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type CardProps = { title: string; children: React.ReactNode; className?: string };
function Card({ title, children, className = "" }: CardProps) {
  return (
    <div className={`card shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden ${className}`}>
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

export default function ChartsPage() {
  const primary = getColor("text-primary-500");
  const warning = getColor("text-warning-500");
  const success = getColor("text-success-500");
  const info = getColor("text-info-500");
  const danger = getColor("text-danger-500");
  const gray = getColor("text-gray-400");

  const sparklineOpts = (color: string, data: number[]) => ({
    chart: { type: "area", sparkline: { enabled: true }, height: 80 },
    series: [{ data }],
    colors: [color],
    stroke: { curve: "smooth", width: 2 },
    fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.45, opacityTo: 0.05 } },
    tooltip: { fixed: { enabled: false }, x: { show: false }, marker: { show: false } },
  });

  const sparkCards = [
    { label: "Total Sales", value: "7,245", change: "+2.5%", color: primary, data: [25, 66, 41, 59, 25, 44, 12, 36, 9, 21] },
    { label: "Earnings", value: "$14,890", change: "+1.2%", color: success, data: [11, 17, 15, 15, 21, 14, 15, 19, 24, 18] },
    { label: "Sales", value: "3,580", change: "+4.1%", color: info, data: [22, 13, 25, 19, 27, 21, 18, 28, 20, 25] },
  ];

  const scatterOpts = {
    chart: { type: "scatter", height: 350, toolbar: { show: false }, fontFamily: "inherit" },
    series: [
      { name: "Sent", data: [[5,8],[10,12],[17,20],[32,27],[11,21],[25,17],[40,23],[48,35]] },
      { name: "Received", data: [[3,6],[8,10],[15,18],[28,22],[9,15],[20,11],[36,19],[44,30]] },
    ],
    colors: [primary, warning],
    xaxis: { type: "category", tickAmount: 6, axisBorder: { show: false }, axisTicks: { show: false }, labels: { style: { colors: gray } } },
    yaxis: { max: 70, labels: { style: { colors: gray } } },
    grid: { strokeDashArray: 4, padding: { left: 10, right: 10, bottom: 10 } },
    tooltip: { theme: "dark" },
    dataLabels: { enabled: false },
    legend: { labels: { colors: gray } },
  };

  const barOpts = {
    chart: { type: "bar", height: 440, stacked: true, toolbar: { show: false }, fontFamily: "inherit" },
    series: [
      { name: "Revenue", data: [80, 120, 105, 130, 90, 110, 140, 125, 115, 95, 130, 145] },
      { name: "Expenses", data: [-30, -45, -35, -50, -40, -38, -55, -48, -42, -35, -50, -60] },
    ],
    colors: [primary, warning],
    plotOptions: { bar: { columnWidth: "60%", borderRadius: 4 } },
    xaxis: { categories: MONTHS, axisBorder: { show: false }, axisTicks: { show: false }, labels: { style: { colors: gray } } },
    yaxis: { labels: { formatter: (val: number) => Math.abs(val) + "K", style: { colors: gray } } },
    grid: { strokeDashArray: 4 },
    tooltip: { theme: "dark", y: { formatter: (val: number) => Math.abs(val) + "K" } },
    dataLabels: { enabled: false },
    legend: { labels: { colors: gray } },
  };

  const lineOpts = {
    chart: { type: "line", height: 350, toolbar: { show: false }, fontFamily: "inherit" },
    series: [
      { name: "Visitors", data: [30, 40, 35, 50, 49, 60, 70, 91, 125, 105, 95, 115] },
      { name: "Registrations", data: [15, 20, 18, 30, 25, 40, 45, 60, 80, 65, 55, 75] },
    ],
    colors: [primary, warning],
    stroke: { curve: "stepline", width: 3 },
    markers: { size: 4, strokeWidth: 2, strokeOpacity: 1 },
    xaxis: { categories: MONTHS, axisBorder: { show: false }, axisTicks: { show: false }, labels: { style: { colors: gray } } },
    yaxis: { labels: { formatter: (val: number) => val.toFixed(0) + "K", style: { colors: gray } } },
    grid: { strokeDashArray: 4 },
    tooltip: { theme: "dark", y: { formatter: (val: number) => val.toFixed(0) + "K" } },
    dataLabels: { enabled: false },
    legend: { labels: { colors: gray } },
  };

  const area30 = Array.from({ length: 30 }, (_, i) => Math.floor(Math.random() * 40) + 10);
  const area30b = Array.from({ length: 30 }, (_, i) => Math.floor(Math.random() * 30) + 5);

  const areaOpts = {
    chart: { type: "area", height: 350, toolbar: { show: false }, fontFamily: "inherit" },
    series: [
      { name: "Direct", data: area30 },
      { name: "Ads", data: area30b },
    ],
    colors: [primary, info],
    stroke: { width: 0, curve: "smooth" },
    fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.3, type: "vertical", gradientToColors: [primary, info] } },
    xaxis: { type: "category", tickAmount: 6, axisBorder: { show: false }, axisTicks: { show: false }, labels: { show: false } },
    yaxis: { labels: { style: { colors: gray } } },
    grid: { strokeDashArray: 2 },
    tooltip: { theme: "dark" },
    dataLabels: { enabled: false },
    legend: { labels: { colors: gray } },
  };

  const mixedOpts = {
    chart: { type: "line", height: 350, stacked: false, toolbar: { show: false }, fontFamily: "inherit" },
    series: [
      { name: "FrontEnd", type: "column", data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30, 21] },
      { name: "Backend", type: "area", data: [44, 55, 41, 67, 22, 43, 21, 41, 56, 27, 43, 27] },
      { name: "Graphics", type: "line", data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39, 51] },
    ],
    colors: [danger, warning, primary],
    stroke: { width: [0, 0, 3], curve: "smooth" },
    plotOptions: { bar: { columnWidth: "60%", borderRadius: 4, borderRadiusApplication: "end" } },
    fill: { opacity: [0.85, 0.25, 1], type: ["solid", "gradient", "solid"] },
    xaxis: { categories: MONTHS, axisBorder: { show: false }, axisTicks: { show: false }, labels: { style: { colors: gray } } },
    yaxis: { labels: { formatter: (val: number) => val.toFixed(0) + "h", style: { colors: gray } } },
    tooltip: { theme: "dark", y: { formatter: (val: number) => val.toFixed(0) + "h worked" } },
    dataLabels: { enabled: false },
    legend: { labels: { colors: gray } },
    grid: { strokeDashArray: 4 },
  };

  const radarOpts = {
    chart: { type: "radar", height: 240, toolbar: { show: false }, fontFamily: "inherit" },
    series: [
      { name: "Visitors", data: [80, 50, 30, 40, 100, 20] },
      { name: "Unique visitors", data: [20, 30, 40, 80, 20, 80] },
    ],
    colors: [warning, primary],
    stroke: { width: 0 },
    fill: { opacity: 1 },
    dropShadow: { enabled: true, blur: 12, opacity: 0.05 },
    xaxis: { categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], labels: { style: { colors: gray } } },
    yaxis: { show: false },
    plotOptions: { radar: { polygons: { strokeWidth: 0 } } },
    legend: { labels: { colors: gray } },
    dataLabels: { enabled: false },
  };

  const pieOpts = {
    chart: { type: "donut", height: 240, fontFamily: "inherit" },
    series: [44, 55, 13],
    colors: [primary, info, danger],
    labels: ["Facebook", "Twitter", "Instagram"],
    plotOptions: { pie: { expandOnClick: false, donut: { size: "65%" } } },
    dataLabels: { enabled: false },
    legend: { show: true, position: "bottom" as const, labels: { colors: gray } },
    tooltip: { theme: "dark", y: { formatter: (val: number) => val + "K Followers" } },
  };

  const radialOpts = {
    chart: { type: "radialBar", height: 280, sparkline: { enabled: true }, fontFamily: "inherit" },
    series: [76],
    colors: [primary],
    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        track: { opacity: 0.2, strokeWidth: "100%", margin: 5, dropShadow: { enabled: true, blur: 3, opacity: 0.1 } },
        dataLabels: {
          name: { show: true, offsetY: -30, color: gray },
          value: { offsetY: -20, color: gray },
        },
      },
    },
    labels: ["Conversion Rate"],
    grid: { padding: { top: -30, bottom: 50 } },
    tooltip: { theme: "dark" },
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Charts</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6 flex flex-col gap-6">

        {/* Sparkline cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sparkCards.map((s) => (
            <div key={s.label} className="card shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden">
              <div className="card-body flex items-center gap-2 pb-0">
                <div className="w-1/2">
                  <p className="text-sm text-gray-400 mb-1">{s.label}</p>
                  <p className="text-2xl font-semibold">{s.value}</p>
                  <p className="text-sm text-success-500 flex items-center gap-1 mt-1">
                    <span className="icon-[tabler--arrow-up-right]" /> {s.change}
                  </p>
                </div>
                <div className="w-1/2">
                  <ApexChart options={sparklineOpts(s.color, s.data)} className="h-20" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scatter & Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card title="Chart Scatter">
            <ApexChart options={scatterOpts} />
          </Card>
          <Card title="Chart Bar">
            <ApexChart options={barOpts} />
          </Card>
        </div>

        {/* Line */}
        <Card title="Chart Line">
          <ApexChart options={lineOpts} />
        </Card>

        {/* Area */}
        <Card title="Chart Area">
          <ApexChart options={areaOpts} />
        </Card>

        {/* Mixed */}
        <Card title="Chart Mixed">
          <ApexChart options={mixedOpts} />
        </Card>

        {/* Radar, Pie, Radial */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card title="Chart Radar">
            <ApexChart options={radarOpts} />
          </Card>
          <Card title="Chart Pie">
            <ApexChart options={pieOpts} />
          </Card>
          <Card title="Chart Radial Bar">
            <ApexChart options={radialOpts} />
          </Card>
        </div>

      </div>
    </div>
  );
}
