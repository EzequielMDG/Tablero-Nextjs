import { Metadata } from "next";

export const metadata: Metadata = { title: "Animations & Spinners" };

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export default function AnimationsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Animations & Spinners</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Spinners">
            <div className="flex flex-wrap items-center gap-6">
              {/* SVG Spinner */}
              <div className="flex flex-col items-center gap-2">
                <svg className="animate-spin h-8 w-8 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="text-xs text-gray-400">SVG Spinner</span>
              </div>
              {/* Border Spinner */}
              <div className="flex flex-col items-center gap-2">
                <span className="block w-8 h-8 border-4 rounded-full border-primary-500 border-r-transparent animate-spin" />
                <span className="text-xs text-gray-400">Border Spinner</span>
              </div>
              {/* Colored variants */}
              {(["primary", "success", "warning", "danger", "info"] as const).map((c) => (
                <span key={c} className={`block w-6 h-6 border-4 rounded-full border-${c}-500 border-r-transparent animate-spin`} />
              ))}
            </div>
          </UICard>

          <UICard title="Ping">
            <div className="flex flex-wrap items-center gap-8">
              {(["danger", "success", "warning", "primary"] as const).map((c) => (
                <div key={c} className="flex flex-col items-center gap-2">
                  <span className="relative flex h-4 w-4">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-${c}-400 opacity-75`} />
                    <span className={`relative inline-flex rounded-full h-4 w-4 bg-${c}-500`} />
                  </span>
                  <span className="text-xs text-gray-400">{c}</span>
                </div>
              ))}
            </div>
          </UICard>

          <UICard title="Pulse (Skeleton Loader)">
            <div className="animate-pulse flex space-x-4 items-center">
              <div className="rounded-full bg-slate-200 dark:bg-slate-700 h-12 w-12 shrink-0" />
              <div className="flex-1 space-y-3 py-1">
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded" />
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
              </div>
            </div>
            <div className="animate-pulse mt-4 space-y-2">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/5" />
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
            </div>
          </UICard>

          <UICard title="Bounce">
            <div className="flex flex-wrap items-end gap-6">
              {(["primary", "success", "warning", "info"] as const).map((c) => (
                <div key={c} className="flex flex-col items-center gap-2">
                  <div className={`animate-bounce bg-white dark:bg-gray-800 p-2 w-10 h-10 ring-1 ring-${c}-500/20 shadow-lg rounded-full flex items-center justify-center text-${c}-500`}>
                    <span className="icon-[tabler--arrow-down] text-lg" />
                  </div>
                  <span className="text-xs text-gray-400">{c}</span>
                </div>
              ))}
            </div>
          </UICard>

        </div>
      </div>
    </div>
  );
}
