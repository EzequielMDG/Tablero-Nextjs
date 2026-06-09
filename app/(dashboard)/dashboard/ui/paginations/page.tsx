import { Metadata } from "next";

export const metadata: Metadata = { title: "Paginations" };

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

const BTN = "px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all text-sm disabled:opacity-50 disabled:pointer-events-none [&.active]:bg-primary-500 [&.active]:text-white [&.active]:pointer-events-none";
const ICON_BTN = "w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all disabled:opacity-50 disabled:pointer-events-none [&.active]:bg-primary-500 [&.active]:text-white [&.active]:pointer-events-none";

export default function PaginationsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Paginations</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Default (Text)">
            <nav className="flex items-center gap-1 flex-wrap">
              <button className={BTN} disabled>Previous</button>
              <button className={`${BTN} active`}>1</button>
              <button className={BTN}>2</button>
              <button className={BTN}>3</button>
              <button className={BTN}>Next</button>
            </nav>
          </UICard>

          <UICard title="Icon Buttons">
            <nav className="flex items-center gap-1 flex-wrap">
              <button className={ICON_BTN} disabled><span className="icon-[tabler--chevrons-left] text-sm" /></button>
              <button className={`${ICON_BTN} active`}>1</button>
              <button className={ICON_BTN}>2</button>
              <button className={ICON_BTN}>3</button>
              <button className={ICON_BTN}><span className="icon-[tabler--chevrons-right] text-sm" /></button>
            </nav>
          </UICard>

          <UICard title="Active & Disabled States">
            <nav className="flex items-center gap-1 flex-wrap">
              <button className={ICON_BTN} disabled><span className="icon-[tabler--chevron-left] text-sm" /></button>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} className={`${ICON_BTN} ${n === 3 ? "active" : ""}`}>{n}</button>
              ))}
              <button className={ICON_BTN}><span className="icon-[tabler--chevron-right] text-sm" /></button>
            </nav>
          </UICard>

          <UICard title="Sizes">
            <div className="space-y-3">
              <nav className="flex items-center gap-1">
                <button className="px-3 py-1.5 text-xs bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 transition-all" disabled>Prev</button>
                {[1,2,3].map((n) => (
                  <button key={n} className={`px-3 py-1.5 text-xs rounded-full hover:bg-gray-200 transition-all ${n === 1 ? "bg-primary-500 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>{n}</button>
                ))}
                <button className="px-3 py-1.5 text-xs bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 transition-all">Next</button>
              </nav>
              <nav className="flex items-center gap-1">
                <button className={BTN} disabled>Prev</button>
                {[1,2,3].map((n) => (
                  <button key={n} className={`${BTN} ${n === 1 ? "active" : ""}`}>{n}</button>
                ))}
                <button className={BTN}>Next</button>
              </nav>
              <nav className="flex items-center gap-1">
                <button className="px-5 py-2.5 text-base bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 transition-all" disabled>Prev</button>
                {[1,2,3].map((n) => (
                  <button key={n} className={`px-5 py-2.5 text-base rounded-full hover:bg-gray-200 transition-all ${n === 1 ? "bg-primary-500 text-white" : "bg-gray-100 dark:bg-gray-800"}`}>{n}</button>
                ))}
                <button className="px-5 py-2.5 text-base bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 transition-all">Next</button>
              </nav>
            </div>
          </UICard>

          <UICard title="Rounded Style">
            <nav className="flex items-center gap-1 flex-wrap">
              <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 transition-all text-sm" disabled>Previous</button>
              {[1,2,3,4,5].map((n) => (
                <button key={n} className={`px-4 py-2 rounded text-sm transition-all ${n === 1 ? "bg-primary-500 text-white" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200"}`}>{n}</button>
              ))}
              <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded hover:bg-gray-200 transition-all text-sm">Next</button>
            </nav>
          </UICard>

          <UICard title="Color Variants">
            <div className="space-y-3">
              {(["primary", "success", "warning", "danger"] as const).map((c) => (
                <nav key={c} className="flex items-center gap-1">
                  {[1,2,3].map((n) => (
                    <button key={n} className={`px-4 py-2 rounded-full text-sm transition-all ${n === 1 ? `bg-${c}-500 text-white` : `bg-${c}-500/10 text-${c}-600 hover:bg-${c}-500/20`}`}>{n}</button>
                  ))}
                </nav>
              ))}
            </div>
          </UICard>

        </div>
      </div>
    </div>
  );
}
