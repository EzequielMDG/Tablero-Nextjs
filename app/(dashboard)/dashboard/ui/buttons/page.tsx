import { Metadata } from "next";

export const metadata: Metadata = { title: "Buttons" };

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

const VARIANTS = ["default", "primary", "success", "warning", "danger", "info", "gray"] as const;

export default function ButtonsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Buttons</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Fill">
            {VARIANTS.map((v) => (
              <button key={v} className={`btn btn-${v}`}>{v.charAt(0).toUpperCase() + v.slice(1)}</button>
            ))}
          </UICard>

          <UICard title="Outline">
            {VARIANTS.map((v) => (
              <button key={v} className={`btn btn-outline-${v}`}>{v.charAt(0).toUpperCase() + v.slice(1)}</button>
            ))}
          </UICard>

          <UICard title="Subtle">
            {(["primary", "success", "warning", "danger", "info"] as const).map((v) => (
              <button key={v} className={`btn btn-subtle-${v}`}>{v.charAt(0).toUpperCase() + v.slice(1)}</button>
            ))}
          </UICard>

          <UICard title="Sizes">
            <button className="btn btn-primary btn-sm">Small</button>
            <button className="btn btn-primary">Default</button>
            <button className="btn btn-primary btn-lg">Large</button>
          </UICard>

          <UICard title="States">
            <button className="btn btn-primary disabled:opacity-70 disabled:pointer-events-none" disabled>Disabled</button>
            <button className="btn btn-success disabled:opacity-70 disabled:pointer-events-none" disabled>Disabled</button>
            <button className="btn btn-primary active [&.active]:bg-primary-700 [&.active]:pointer-events-none">Active</button>
          </UICard>

          <UICard title="Icon Buttons">
            <button className="btn btn-default !inline-flex items-center">
              <span className="icon-[tabler--activity] me-2" /> Activity
            </button>
            <button className="btn btn-primary !inline-flex items-center">
              <span className="icon-[tabler--download] me-2" /> Download
            </button>
            <button className="btn btn-outline-primary !inline-flex items-center">
              Settings <span className="icon-[tabler--settings] ms-2" />
            </button>
            <button className="btn btn-success !inline-flex items-center justify-center w-10 h-10 !p-0">
              <span className="icon-[tabler--plus]" />
            </button>
            <button className="btn btn-outline-danger !inline-flex items-center justify-center rounded-full w-10 h-10 !p-0">
              <span className="icon-[tabler--trash]" />
            </button>
          </UICard>

          <UICard title="Split Button">
            <div className="flex">
              <button className="btn btn-danger !rounded-tr-none !rounded-br-none">Action</button>
              <div className="relative">
                <button className="btn btn-danger !rounded-tl-none !rounded-bl-none !px-2 border-l border-white/20" data-bs-toggle="dropdown">
                  <span className="icon-[tabler--chevron-down] text-lg leading-none" />
                </button>
                <ul className="dropdown-menu py-2 hidden [&.show]:block min-w-36">
                  <li><a href="#!" className="dropdown-item">Action</a></li>
                  <li><a href="#!" className="dropdown-item">Another action</a></li>
                  <li><a href="#!" className="dropdown-item">Something else</a></li>
                </ul>
              </div>
            </div>
            <div className="flex">
              <button className="btn btn-primary !rounded-tr-none !rounded-br-none">Action</button>
              <div className="relative">
                <button className="btn btn-primary !rounded-tl-none !rounded-bl-none !px-2 border-l border-white/20" data-bs-toggle="dropdown">
                  <span className="icon-[tabler--chevron-down] text-lg leading-none" />
                </button>
                <ul className="dropdown-menu py-2 hidden [&.show]:block min-w-36">
                  <li><a href="#!" className="dropdown-item">Action</a></li>
                  <li><a href="#!" className="dropdown-item">Another action</a></li>
                </ul>
              </div>
            </div>
          </UICard>

          <UICard title="Loading Buttons">
            {(["primary", "success", "warning"] as const).map((c) => (
              <button key={c} className={`btn btn-${c} !inline-flex items-center`}>
                <span className={`block w-4 h-4 border-2 rounded-full border-white border-r-transparent animate-spin me-2`} />
                Loading...
              </button>
            ))}
          </UICard>

        </div>
      </div>
    </div>
  );
}
