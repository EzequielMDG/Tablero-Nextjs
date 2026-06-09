import { Metadata } from "next";

export const metadata: Metadata = { title: "Collapse" };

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

const BODY = "This is the accordion body. It is shown by default, until the collapse plugin adds the appropriate classes. This element contains the accordion body which slides down when opened.";

export default function CollapsePage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Collapse</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="md:col-span-2">
            <UICard title="Basic Accordion">
              <div id="accordionExampleGroup" className="space-y-3">
                {[
                  { id: "collapseOne", title: "Accordion Item #1", open: true },
                  { id: "collapseTwo", title: "Accordion Item #2", open: false },
                  { id: "collapseThree", title: "Accordion Item #3", open: false },
                ].map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-card">
                    <div
                      role="button"
                      className="flex p-4 items-center justify-between cursor-pointer"
                      data-bs-toggle="collapse"
                      data-bs-target={`#${item.id}`}
                      aria-expanded={item.open ? "true" : "false"}
                    >
                      <h4 className="text-base font-semibold truncate pr-3">{item.title}</h4>
                      <span className="collapse-arrow flex items-center justify-center w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700">
                        <span className="icon-[tabler--chevron-up] text-lg" />
                      </span>
                    </div>
                    <div id={item.id} className={`collapse ${item.open ? "show" : ""}`} data-bs-parent="#accordionExampleGroup">
                      <div className="px-4 pb-4 text-sm text-gray-400">{BODY}</div>
                    </div>
                  </div>
                ))}
              </div>
            </UICard>
          </div>

          <div className="md:col-span-2">
            <UICard title="Accordion with Icon">
              <div id="accordionIconGroup" className="space-y-3">
                {[
                  { id: "iconOne", title: "What is Tailwind CSS?", icon: "icon-[tabler--brand-tailwind]", open: true },
                  { id: "iconTwo", title: "How to use Bootstrap?", icon: "icon-[tabler--brand-bootstrap]", open: false },
                  { id: "iconThree", title: "What is Next.js?", icon: "icon-[tabler--brand-nextjs]", open: false },
                ].map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-card">
                    <div
                      role="button"
                      className="flex p-4 items-center justify-between cursor-pointer"
                      data-bs-toggle="collapse"
                      data-bs-target={`#${item.id}`}
                      aria-expanded={item.open ? "true" : "false"}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`${item.icon} text-xl text-primary-500`} />
                        <h4 className="text-base font-semibold">{item.title}</h4>
                      </div>
                      <span className="collapse-arrow flex items-center justify-center w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700">
                        <span className="icon-[tabler--chevron-up] text-lg" />
                      </span>
                    </div>
                    <div id={item.id} className={`collapse ${item.open ? "show" : ""}`} data-bs-parent="#accordionIconGroup">
                      <div className="px-4 pb-4 text-sm text-gray-400">{BODY}</div>
                    </div>
                  </div>
                ))}
              </div>
            </UICard>
          </div>

          <div className="md:col-span-2">
            <UICard title="Accordion with Icon + Subtitle">
              <div id="accordionSubGroup" className="space-y-3">
                {[
                  { id: "subOne", title: "Account Settings", sub: "Manage your account preferences", icon: "icon-[tabler--user-circle]", color: "bg-primary-500/20 text-primary-500", open: true },
                  { id: "subTwo", title: "Security", sub: "Password and 2-factor authentication", icon: "icon-[tabler--shield]", color: "bg-success-500/20 text-success-500", open: false },
                  { id: "subThree", title: "Notifications", sub: "Configure alerts and notifications", icon: "icon-[tabler--bell]", color: "bg-warning-500/20 text-warning-500", open: false },
                ].map((item) => (
                  <div key={item.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-card">
                    <div
                      role="button"
                      className="flex p-4 items-center justify-between cursor-pointer"
                      data-bs-toggle="collapse"
                      data-bs-target={`#${item.id}`}
                      aria-expanded={item.open ? "true" : "false"}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center shrink-0`}>
                          <span className={`${item.icon} text-lg`} />
                        </div>
                        <div className="pr-3 overflow-hidden">
                          <h4 className="text-base font-semibold truncate">{item.title}</h4>
                          <span className="block truncate text-sm opacity-60">{item.sub}</span>
                        </div>
                      </div>
                      <span className="collapse-arrow flex items-center justify-center w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 shrink-0">
                        <span className="icon-[tabler--chevron-up] text-lg" />
                      </span>
                    </div>
                    <div id={item.id} className={`collapse ${item.open ? "show" : ""}`} data-bs-parent="#accordionSubGroup">
                      <div className="px-4 pb-4 text-sm text-gray-400">{BODY}</div>
                    </div>
                  </div>
                ))}
              </div>
            </UICard>
          </div>

        </div>
      </div>
    </div>
  );
}
