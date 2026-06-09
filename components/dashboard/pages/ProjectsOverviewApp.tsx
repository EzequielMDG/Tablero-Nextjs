"use client";
import ApexChart from "@/components/dashboard/ui/ApexChart";

function useTailwindColor(cls: string, prop: string): string {
  if (typeof window === "undefined") return "#6366f1";
  const el = document.createElement("div");
  el.className = cls;
  el.style.cssText = "position:absolute;visibility:hidden";
  document.body.appendChild(el);
  const c = getComputedStyle(el).getPropertyValue(prop).trim();
  document.body.removeChild(el);
  return c || "#6366f1";
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const ACTIVITIES = [
  { icon: "icon-[tabler--git-commit]", color: "text-primary-500 bg-primary-50 dark:bg-primary-900/20", title: "Repository pushed", desc: "3 new commits pushed to main branch", time: "2h ago" },
  { icon: "icon-[tabler--message-circle]", color: "text-success-500 bg-success-50 dark:bg-success-900/20", title: "New comment", desc: "Adam Milne commented on task #42", time: "5h ago" },
  { icon: "icon-[tabler--user-plus]", color: "text-info-500 bg-info-50 dark:bg-info-900/20", title: "Team member added", desc: "Natasha Vlahovic joined the project", time: "1d ago" },
  { icon: "icon-[tabler--circle-check]", color: "text-success-500 bg-success-50 dark:bg-success-900/20", title: "Task completed", desc: "API integration milestone reached", time: "2d ago" },
  { icon: "icon-[tabler--file-description]", color: "text-warning-500 bg-warning-50 dark:bg-warning-900/20", title: "Document updated", desc: "Project spec v2.1 uploaded", time: "3d ago" },
];

const FILES = [
  { icon: "/dashboard-img/icons/files/pdf.svg", name: "Project Brief.pdf", size: "240 KB" },
  { icon: "/dashboard-img/icons/files/doc.svg", name: "Technical Spec.docx", size: "128 KB" },
  { icon: "/dashboard-img/icons/files/css.svg", name: "Design System.css", size: "56 KB" },
  { icon: "/dashboard-img/icons/files/sql.svg", name: "DB Schema.sql", size: "18 KB" },
];

export default function ProjectsOverviewApp() {
  const primary = useTailwindColor("text-primary-500", "color");
  const success = useTailwindColor("text-success-500", "color");

  const chartOptions: Record<string, any> = {
    chart: { type: "bar", height: 280, toolbar: { show: false }, fontFamily: "inherit" },
    series: [
      { name: "Working Hours", data: [8, 6, 9, 7, 8] },
      { name: "Tasks Completed", data: [3, 5, 4, 6, 5] },
    ],
    colors: [primary, success],
    plotOptions: {
      bar: { borderRadius: 6, columnWidth: "60%", borderRadiusApplication: "around", grouped: true },
    },
    fill: { type: "gradient", gradient: { shade: "light", type: "vertical", shadeIntensity: 0.2, gradientToColors: [primary, success], opacityFrom: 0.9, opacityTo: 0.6 } },
    xaxis: { categories: DAYS, axisBorder: { show: false }, axisTicks: { show: false }, labels: { style: { colors: "#9ca3af" } } },
    yaxis: { show: false },
    grid: { show: false },
    legend: { position: "top", horizontalAlign: "right", markers: { width: 8, height: 8, radius: 50 } },
    tooltip: { theme: "dark" },
    dataLabels: { enabled: false },
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4 flex items-center gap-3">
        <a href="/dashboard/projects" className="text-gray-400 hover:text-primary-500 transition-all">
          <span className="icon-[tabler--arrow-left] text-xl" />
        </a>
        <h4 className="text-2xl font-semibold">Project Overview</h4>
      </div>

      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Left column */}
          <div className="md:col-span-7 flex flex-col gap-6">

            {/* Project header card */}
            <div className="card shadow-card border border-gray-200 dark:border-gray-900">
              <div className="card-body">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="badge badge-warning">Due Jun 30</span>
                    <h5 className="card-title mb-0">Website Redesign</h5>
                    <span className="badge badge-success">Active</span>
                  </div>
                  <div className="flex -space-x-2">
                    {["/dashboard-img/avatars/w1.jpg", "/dashboard-img/avatars/m2.jpg", "/dashboard-img/avatars/w2.jpg", "/dashboard-img/avatars/m3.jpg"].map((a, i) => (
                      <img key={i} src={a} className="w-8 h-8 rounded-full ring-2 ring-white dark:ring-gray-900" alt="" />
                    ))}
                    <div className="w-8 h-8 rounded-full ring-2 ring-white dark:ring-gray-900 bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 text-xs font-medium">+6</div>
                  </div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Complete overhaul of the company website with modern UI, improved UX, and full mobile responsiveness. Integration with CMS and analytics platform required.
                </p>
              </div>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Budget Spent", value: "$9,125", icon: "icon-[tabler--currency-dollar]", color: "text-primary-500" },
                { label: "Hours Spent", value: "120h", icon: "icon-[tabler--clock]", color: "text-info-500" },
                { label: "Progress", value: "84%", icon: "icon-[tabler--chart-line]", color: "text-success-500" },
              ].map((s) => (
                <div key={s.label} className="card shadow-card border border-gray-200 dark:border-gray-900">
                  <div className="card-body py-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 uppercase tracking-wider">{s.label}</span>
                      <span className={`${s.icon} text-xl ${s.color}`} />
                    </div>
                    <p className="text-2xl font-bold">{s.value}</p>
                    {s.label === "Progress" && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-success-500" style={{ width: "84%" }} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Project activity chart */}
            <div className="card shadow-card border border-gray-200 dark:border-gray-900">
              <div className="card-body">
                <h6 className="font-semibold mb-1">Project Overview</h6>
                <p className="text-sm text-gray-400 mb-4">Working hours and tasks completed this week</p>
                <ApexChart options={chartOptions} />
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="md:col-span-5 flex flex-col gap-6">

            {/* Recent Activity */}
            <div className="card shadow-card border border-gray-200 dark:border-gray-900">
              <div className="card-body">
                <h6 className="font-semibold mb-4">Recent Activity</h6>
                <ol className="relative">
                  {ACTIVITIES.map((a, i) => (
                    <li key={i} className={`flex gap-3 ${i < ACTIVITIES.length - 1 ? "pb-5 before:content-[''] before:absolute before:left-4 before:mt-8 before:h-[calc(100%-theme(spacing.8))] before:border-l before:border-dashed before:border-gray-200 dark:before:border-gray-700" : ""}`}>
                      <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${a.color}`}>
                        <span className={`${a.icon} text-base`} />
                      </div>
                      <div className="flex-grow">
                        <p className="font-medium text-sm">{a.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{a.desc}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">{a.time}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Files */}
            <div className="card shadow-card border border-gray-200 dark:border-gray-900">
              <div className="card-body">
                <div className="flex items-center justify-between mb-4">
                  <h6 className="font-semibold">Files</h6>
                  <button type="button" className="btn btn-sm btn-outline-primary !flex items-center">
                    <span className="icon-[tabler--upload] me-1" /> Upload
                  </button>
                </div>
                <div className="flex flex-col gap-3">
                  {FILES.map((f) => (
                    <div key={f.name} className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group">
                      <img src={f.icon} className="w-8 shrink-0" alt="" />
                      <div className="flex-grow overflow-hidden">
                        <p className="text-sm font-medium truncate">{f.name}</p>
                        <p className="text-xs text-gray-400">{f.size}</p>
                      </div>
                      <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-all">
                        <div className="relative">
                          <button data-bs-toggle="dropdown" className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                            <span className="icon-[carbon--overflow-menu-vertical]" />
                          </button>
                          <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
                            <a href="#!" className="dropdown-item"><span className="icon-[tabler--download]" /> Download</a>
                            <a href="#!" className="dropdown-item"><span className="icon-[tabler--share]" /> Share</a>
                            <a href="#!" className="dropdown-item"><span className="icon-[tabler--trash]" /> Delete</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
