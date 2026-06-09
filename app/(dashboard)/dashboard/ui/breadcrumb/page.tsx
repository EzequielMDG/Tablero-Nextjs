import { Metadata } from "next";

export const metadata: Metadata = { title: "Breadcrumb" };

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

const ITEMS = ["Home", "Library", "Data"];

export default function BreadcrumbPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Breadcrumb</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Chevron Divider">
            <nav aria-label="breadcrumb">
              <ol className="flex items-center flex-wrap gap-1">
                {ITEMS.map((item, i) => (
                  <li key={item} className="flex items-center gap-1">
                    {i > 0 && <span className="icon-[tabler--chevron-right] opacity-30 text-sm" />}
                    {i < ITEMS.length - 1 ? (
                      <a href="#!" className="hover:text-primary-500 transition-all">{item}</a>
                    ) : (
                      <span className="text-gray-400">{item}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </UICard>

          <UICard title="Slash Divider">
            <nav aria-label="breadcrumb">
              <ol className="flex items-center flex-wrap gap-1">
                {ITEMS.map((item, i) => (
                  <li key={item} className="flex items-center gap-1">
                    {i > 0 && <span className="opacity-30 text-sm">/</span>}
                    {i < ITEMS.length - 1 ? (
                      <a href="#!" className="hover:text-primary-500 transition-all">{item}</a>
                    ) : (
                      <span className="text-gray-400">{item}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </UICard>

          <UICard title="Dot Divider">
            <nav aria-label="breadcrumb">
              <ol className="flex items-center flex-wrap gap-1">
                {ITEMS.map((item, i) => (
                  <li key={item} className="flex items-center gap-1">
                    {i > 0 && <span className="opacity-30 w-1 h-1 rounded-full bg-current inline-block" />}
                    {i < ITEMS.length - 1 ? (
                      <a href="#!" className="hover:text-primary-500 transition-all">{item}</a>
                    ) : (
                      <span className="text-gray-400">{item}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </UICard>

          <UICard title="With Home Icon">
            <nav aria-label="breadcrumb">
              <ol className="flex items-center flex-wrap gap-1">
                <li className="flex items-center gap-1">
                  <a href="#!" className="hover:text-primary-500 transition-all flex items-center">
                    <span className="icon-[tabler--home] text-base" />
                  </a>
                </li>
                {["Library", "Data"].map((item, i) => (
                  <li key={item} className="flex items-center gap-1">
                    <span className="icon-[tabler--chevron-right] opacity-30 text-sm" />
                    {i === 0 ? (
                      <a href="#!" className="hover:text-primary-500 transition-all">{item}</a>
                    ) : (
                      <span className="text-gray-400">{item}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </UICard>

          <UICard title="Colored Variants">
            {(["primary", "success", "warning", "danger"] as const).map((c) => (
              <nav key={c} aria-label="breadcrumb">
                <ol className={`flex items-center flex-wrap gap-1 text-${c}-500`}>
                  {ITEMS.map((item, i) => (
                    <li key={item} className="flex items-center gap-1">
                      {i > 0 && <span className="icon-[tabler--chevron-right] opacity-50 text-sm" />}
                      {i < ITEMS.length - 1 ? (
                        <a href="#!" className={`hover:text-${c}-700 transition-all`}>{item}</a>
                      ) : (
                        <span className="opacity-60">{item}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            ))}
          </UICard>

        </div>
      </div>
    </div>
  );
}
