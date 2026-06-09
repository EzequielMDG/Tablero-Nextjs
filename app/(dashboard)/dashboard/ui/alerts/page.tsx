import { Metadata } from "next";

export const metadata: Metadata = { title: "Alerts" };

const COLORS = ["primary", "success", "warning", "danger", "info", "gray"] as const;

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4 flex flex-col gap-3">{children}</div>
    </div>
  );
}

export default function AlertsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Alerts</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Default">
            {COLORS.map((c) => (
              <div key={c} className={`px-4 py-3 rounded-lg bg-${c}-500/20 border border-${c}-500/25 text-${c}-900 dark:text-${c}-300`}>
                A simple <strong>{c}</strong> alert — check it out!
              </div>
            ))}
          </UICard>

          <UICard title="Fill">
            {COLORS.map((c) => (
              <div key={c} className={`px-4 py-3 rounded-lg bg-${c}-500 text-white`}>
                A simple <strong>{c}</strong> alert — check it out!
              </div>
            ))}
          </UICard>

          <UICard title="Left Border">
            {COLORS.map((c) => (
              <div key={c} className={`px-4 py-3 rounded-lg bg-${c}-500/20 border-l-4 border-${c}-500`}>
                A simple <strong>{c}</strong> alert — check it out!
              </div>
            ))}
          </UICard>

          <UICard title="Icon Alert">
            {(["primary", "success", "warning", "danger"] as const).map((c) => (
              <div key={c} className={`px-4 py-3 flex items-center rounded-lg bg-${c}-500/20 border border-${c}-500/25 text-${c}-900 dark:text-${c}-300`}>
                <span className={`icon-[tabler--alert-square-rounded] text-2xl shrink-0 text-${c}-500`} />
                <span className="flex-grow ps-3">A simple <strong>{c}</strong> alert with an icon.</span>
              </div>
            ))}
          </UICard>

          <UICard title="Additional Content">
            <div className="px-4 py-3 flex items-start rounded-lg bg-success-500/20 border border-success-500/25 text-success-900 dark:text-success-300">
              <div className="w-8 h-8 rounded-full bg-success-500/20 flex items-center justify-center shrink-0">
                <span className="icon-[tabler--check] text-success-600" />
              </div>
              <div className="flex-grow ps-3">
                <h5 className="font-semibold mb-1">Well done!</h5>
                <p className="text-sm">Aww yeah, you successfully read this important alert message.</p>
                <hr className="border-success-500/25 my-2" />
                <p className="text-sm">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
              </div>
            </div>
          </UICard>

          <UICard title="Dismissible">
            {(["primary", "warning", "danger"] as const).map((c) => (
              <div key={c} className={`px-4 py-3 pr-9 relative flex items-center rounded-lg bg-${c}-500/20 border border-${c}-500/25 text-${c}-900 dark:text-${c}-300`} role="alert">
                A dismissible <strong>{c}</strong> alert.
                <button data-bs-dismiss="alert" className={`absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-${c}-500 hover:text-${c}-700 transition-all`}>
                  <span className="icon-[tabler--x]" />
                </button>
              </div>
            ))}
          </UICard>

        </div>
      </div>
    </div>
  );
}
