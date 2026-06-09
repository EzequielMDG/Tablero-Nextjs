import { Metadata } from "next";

export const metadata: Metadata = { title: "Documentation" };

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg p-6">
      <h5 className="text-xl font-semibold mb-4">{title}</h5>
      {children}
    </div>
  );
}
function Code({ children }: { children: React.ReactNode }) {
  return <code className="text-danger-500 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono">{children}</code>;
}
function Pre({ children }: { children: string }) {
  return (
    <pre className="language-bash px-4 py-3 bg-gray-800 text-gray-100 rounded-lg text-sm font-mono overflow-x-auto mb-4 whitespace-pre-wrap">
      {children}
    </pre>
  );
}
function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="text-primary-500 hover:underline" target="_blank" rel="noopener noreferrer">{children}</a>;
}

const CSS_VARS = [
  ["--color-primary-50", "#eef2ff"],
  ["--color-primary-100", "#e0e7ff"],
  ["--color-primary-200", "#c7d2fe"],
  ["--color-primary-300", "#a5b4fc"],
  ["--color-primary-400", "#818cf8"],
  ["--color-primary-500", "#6366f1"],
  ["--color-primary-600", "#4f46e5"],
  ["--color-primary-700", "#4338ca"],
  ["--color-primary-800", "#3730a3"],
  ["--color-primary-900", "#312e81"],
  ["--color-primary-950", "#1e1b4b"],
];

export default function DocumentationPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Getting Started</h4>
        <nav className="flex items-center gap-1 mt-1 text-sm text-gray-400">
          <a href="/dashboard" className="hover:text-primary-500">Home</a>
          <span className="icon-[tabler--chevron-right] text-xs opacity-50" />
          <span>Documentation</span>
          <span className="icon-[tabler--chevron-right] text-xs opacity-50" />
          <span className="text-gray-700 dark:text-gray-300">Get started</span>
        </nav>
      </div>

      <div className="content px-4 lg:px-6 xl:px-12 pb-6 flex flex-col gap-6">

        {/* Tech Stack */}
        <Card title="Tech Stack">
          <p className="text-sm text-gray-400 mb-4">This Next.js template is built with the following technologies:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[
              { icon: "icon-[tabler--brand-nextjs]", name: "Next.js 16", desc: "App Router" },
              { icon: "icon-[tabler--brand-tailwind]", name: "Tailwind CSS 4", desc: "@plugin directive" },
              { icon: "icon-[tabler--brand-bootstrap]", name: "Bootstrap 5", desc: "UI components" },
              { icon: "icon-[tabler--chart-bar]", name: "ApexCharts", desc: "v5.14.0" },
              { icon: "icon-[tabler--calendar-month]", name: "FullCalendar", desc: "daygrid + interaction" },
              { icon: "icon-[tabler--calendar]", name: "Flatpickr", desc: "Date picker" },
              { icon: "icon-[tabler--list-check]", name: "Tom Select", desc: "Enhanced selects" },
              { icon: "icon-[tabler--arrows-move]", name: "Dragula", desc: "Drag & drop" },
            ].map((t) => (
              <div key={t.name} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-800 hover:border-primary-500/30 transition-all">
                <span className={`${t.icon} text-2xl text-primary-500 shrink-0`} />
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Start */}
        <Card title="Quick Start">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Clone the repository and install dependencies to get started.
          </p>
          <Pre>{`git clone https://github.com/your-org/assan-nextjs-template.git
cd assan-nextjs-template
npm install
npm run dev`}</Pre>
          <p className="text-sm text-gray-400">
            The dev server will start at <Code>http://localhost:3000</Code>. The dashboard is at <Code>/dashboard</Code>.
          </p>
        </Card>

        {/* Project Structure */}
        <Card title="Project Structure">
          <Pre>{`assan-nextjs-template/
├── app/
│   ├── (default)/          # Marketing / public pages
│   ├── (auth)/             # Sign in, Sign up
│   └── (dashboard)/        # Admin dashboard
│       ├── dashboard/       # Dashboard routes
│       │   ├── analytics/
│       │   ├── crm/
│       │   ├── account/
│       │   ├── ui/          # UI component showcase
│       │   ├── charts/
│       │   ├── forms/
│       │   └── tables/
│       └── apps/            # App pages
│           ├── calendar/
│           ├── chat/
│           ├── inbox/
│           ├── projects/
│           └── tasks/
├── components/
│   └── dashboard/
│       ├── layout/          # DashboardSidebar, DashboardHeader
│       ├── pages/           # Page-level components
│       └── ui/              # Shared UI components
├── public/
│   └── dashboard-img/       # Avatars, icons, product images
└── styles/
    └── dashboard.css        # Tailwind + Bootstrap + custom`}</Pre>
        </Card>

        {/* Customizing Colors & Fonts */}
        <Card title="Customizing Colors & Fonts">
          <div className="mb-6">
            <h6 className="font-semibold mb-2">Fonts</h6>
            <p className="text-sm text-gray-400 mb-3">
              The dashboard uses <strong>Public Sans</strong> loaded via <Code>next/font/google</Code>.
              To change the font, edit <Code>app/(dashboard)/layout.tsx</Code>:
            </p>
            <Pre>{`import { Public_Sans } from "next/font/google";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});`}</Pre>
            <p className="text-sm text-gray-400">
              Then in <Code>styles/dashboard.css</Code>, the font is applied via:
            </p>
            <Pre>{`@theme {
  --font-sans: "Public Sans";
  --text-base: 0.935rem;
}`}</Pre>
          </div>
          <div>
            <h6 className="font-semibold mb-2">Colors</h6>
            <p className="text-sm text-gray-400 mb-3">
              The primary color palette is defined in <Code>styles/dashboard.css</Code> using Tailwind CSS 4 custom properties.
              Change <Code>--color-primary-*</Code> to customize the brand color across the entire dashboard:
            </p>
            <div className="font-mono flex flex-col gap-1 text-sm bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-4">
              {CSS_VARS.map(([name, val]) => (
                <div key={name} className="flex gap-2 items-center">
                  <span className="text-gray-400">{name}:</span>
                  <span className="text-danger-500">{val}</span>
                  <span className="w-4 h-4 rounded-sm border border-gray-200 dark:border-gray-700 inline-block" style={{ backgroundColor: val }} />
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400">
              The same pattern applies for <Code>--color-success-*</Code>, <Code>--color-danger-*</Code>, <Code>--color-warning-*</Code>, and <Code>--color-info-*</Code>.
            </p>
          </div>
        </Card>

        {/* Iconify */}
        <Card title="Icons (Iconify for Tailwind 4)">
          <p className="text-sm text-gray-400 mb-3">
            Icons use the <Link href="https://iconify.design">Iconify</Link> Tailwind 4 plugin.
            The syntax is <Code>icon-[collection--icon-name]</Code>.
          </p>
          <Pre>{`# Install icon sets
npm install @iconify-json/tabler @iconify-json/carbon

# In dashboard.css
@plugin "@iconify/tailwind4";`}</Pre>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm">
            <div>
              <p className="font-medium mb-2">Tabler Icons</p>
              <Pre>{`<span className="icon-[tabler--home]" />
<span className="icon-[tabler--bell]" />
<span className="icon-[tabler--settings]" />`}</Pre>
            </div>
            <div>
              <p className="font-medium mb-2">Carbon Icons</p>
              <Pre>{`<span className="icon-[carbon--user]" />
<span className="icon-[carbon--email]" />
<span className="icon-[carbon--sun]" />`}</Pre>
            </div>
          </div>
        </Card>

        {/* Dark Mode */}
        <Card title="Dark Mode">
          <p className="text-sm text-gray-400 mb-3">
            Dark mode toggles the <Code>.dark</Code> class on <Code>document.documentElement</Code> and persists the preference to <Code>localStorage</Code> under the key <Code>dashboard-dark</Code>.
          </p>
          <Pre>{`// Toggle dark mode
const isDark = document.documentElement.classList.toggle("dark");
localStorage.setItem("dashboard-dark", isDark ? "1" : "");

// On page load (in DashboardBootstrapLoader)
if (localStorage.getItem("dashboard-dark")) {
  document.documentElement.classList.add("dark");
}`}</Pre>
          <p className="text-sm text-gray-400">
            All components use Tailwind&apos;s <Code>dark:</Code> variant. The dark-mode toggle button lives in <Code>components/dashboard/layout/DashboardHeader.tsx</Code>.
          </p>
        </Card>

        {/* Bootstrap */}
        <Card title="Bootstrap 5 Integration">
          <p className="text-sm text-gray-400 mb-3">
            Bootstrap 5 is loaded client-side via <Code>DashboardBootstrapLoader</Code>. It auto-initializes dropdowns, offcanvas, modals, collapse, and tooltips.
            Use <Code>data-bs-*</Code> attributes in JSX:
          </p>
          <Pre>{`{/* Dropdown */}
<button data-bs-toggle="dropdown">Open</button>
<div className="dropdown-menu hidden [&.show]:block">...</div>

{/* Modal */}
<button data-bs-toggle="modal" data-bs-target="#myModal">Open</button>
<div id="myModal" className="modal fade hidden [&.show]:block">...</div>

{/* Collapse / Accordion */}
<button data-bs-toggle="collapse" data-bs-target="#item1">Toggle</button>
<div id="item1" className="collapse show">Content</div>`}</Pre>
        </Card>

        {/* ApexCharts */}
        <Card title="ApexCharts">
          <p className="text-sm text-gray-400 mb-3">
            Use the shared <Code>ApexChart</Code> wrapper component. Pass the full ApexCharts config (including <Code>chart.type</Code>, <Code>series</Code>, and <Code>chart.height</Code>) inside the <Code>options</Code> prop:
          </p>
          <Pre>{`import ApexChart from "@/components/dashboard/ui/ApexChart";

export default function MyChart() {
  const options = {
    chart: { type: "bar", height: 350, toolbar: { show: false } },
    series: [{ name: "Sales", data: [30, 40, 45, 50, 49, 60, 70] }],
    colors: ["#6366f1"],
    xaxis: { categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
  };
  return <ApexChart options={options} />;
}`}</Pre>
          <p className="text-sm text-gray-400">
            To use Tailwind colors in charts, call <Code>getComputedStyle</Code> on a temp element inside <Code>useEffect</Code> or at the top of a <Code>&quot;use client&quot;</Code> component body.
          </p>
        </Card>

      </div>
    </div>
  );
}
