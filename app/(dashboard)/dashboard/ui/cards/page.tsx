import { Metadata } from "next";

export const metadata: Metadata = { title: "Cards" };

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

export default function CardsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Cards</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Basic Card */}
          <UICard title="Basic Card">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-card">
              <div className="px-4 pt-3">
                <h5 className="text-lg font-semibold">Card Title</h5>
              </div>
              <div className="px-4 py-3">
                <p className="text-sm text-gray-400">Some quick example text to build on the card title and make up the bulk of the card&apos;s content.</p>
              </div>
            </div>
          </UICard>

          {/* Card with Search */}
          <UICard title="Card with Search">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-card">
              <div className="px-4 pt-3 flex items-center justify-between">
                <h5 className="text-lg font-semibold">Card Title</h5>
                <div className="relative">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 pl-2 text-gray-400 pointer-events-none">
                    <span className="icon-[tabler--search] text-sm" />
                  </span>
                  <input type="search" placeholder="Search..." className="form-input form-input-sm !ps-8 w-36" />
                </div>
              </div>
              <div className="px-4 py-3">
                <p className="text-sm text-gray-400">Card content with search header.</p>
              </div>
            </div>
          </UICard>

          {/* Card with Dropdown */}
          <UICard title="Card with Dropdown">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-card">
              <div className="px-4 pt-3 flex items-center justify-between">
                <h5 className="text-lg font-semibold">Card Title</h5>
                <div className="relative">
                  <button data-bs-toggle="dropdown" className="flex items-center justify-center w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-primary-500 hover:text-white">
                    <span className="icon-[carbon--overflow-menu-vertical]" />
                  </button>
                  <div className="dropdown-menu min-w-36 py-2 hidden [&.show]:block">
                    <a href="#!" className="dropdown-item">Action</a>
                    <a href="#!" className="dropdown-item">Another action</a>
                    <a href="#!" className="dropdown-item">Something else</a>
                  </div>
                </div>
              </div>
              <div className="px-4 py-3">
                <p className="text-sm text-gray-400">Card content with a 3-dot overflow menu.</p>
              </div>
            </div>
          </UICard>

          {/* Card with Tabs */}
          <UICard title="Card with Tabs">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-card">
              <div className="px-4 pt-3 flex items-center justify-between">
                <h5 className="text-lg font-semibold">Card Title</h5>
                <nav className="flex items-center">
                  {["Tab 1", "Tab 2", "Tab 3"].map((tab, i) => (
                    <a key={tab} href={`#tab${i + 1}`} data-bs-toggle="tab"
                      className={`nav-link block text-sm px-3 py-1 border border-gray-200 dark:border-gray-600 ${i === 0 ? "rounded-s [&.active]:bg-primary-500 [&.active]:text-white [&.active]:border-primary-500 active" : i === 2 ? "rounded-e [&.active]:bg-primary-500 [&.active]:text-white [&.active]:border-primary-500" : "[&.active]:bg-primary-500 [&.active]:text-white [&.active]:border-primary-500 border-x-0"}`}>
                      {tab}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="tab-content px-4 py-3">
                <div id="tab1" className="tab-pane active show text-sm text-gray-400">Content for Tab 1. Some quick example text.</div>
                <div id="tab2" className="tab-pane hidden text-sm text-gray-400">Content for Tab 2. Different content here.</div>
                <div id="tab3" className="tab-pane hidden text-sm text-gray-400">Content for Tab 3. Yet another tab.</div>
              </div>
            </div>
          </UICard>

          {/* Card with Image */}
          <UICard title="Card with Image">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-card overflow-hidden">
              <img src="/dashboard-img/900x600/1.jpg" className="max-w-full w-full h-36 object-cover" alt="" />
              <div className="px-4 py-3">
                <h5 className="font-semibold mb-1">Card Title</h5>
                <p className="text-sm text-gray-400 mb-3">Card with bottom image and action button.</p>
                <button className="btn btn-sm btn-primary">Go somewhere</button>
              </div>
            </div>
          </UICard>

          {/* Card with Image Top */}
          <UICard title="Card with Image Top">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-card overflow-hidden">
              <img src="/dashboard-img/900x600/2.jpg" className="max-w-full w-full h-36 object-cover rounded-t-lg" alt="" />
              <div className="px-4 py-3">
                <h5 className="font-semibold mb-1">Card Title</h5>
                <p className="text-sm text-gray-400">Card with top image.</p>
              </div>
            </div>
          </UICard>

          {/* Collapse Card (Accordion-style) */}
          <div className="md:col-span-2">
            <UICard title="Collapsible Card">
              <div id="collapseCardGroup" className="space-y-3">
                {[
                  { id: "ccard1", title: "Collapsible Item 1", open: true },
                  { id: "ccard2", title: "Collapsible Item 2", open: false },
                  { id: "ccard3", title: "Collapsible Item 3", open: false },
                ].map((item) => (
                  <div key={item.id} className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div
                      role="button"
                      className="flex p-4 items-center justify-between cursor-pointer"
                      data-bs-toggle="collapse"
                      data-bs-target={`#${item.id}`}
                      aria-expanded={item.open ? "true" : "false"}
                    >
                      <h6 className="font-semibold">{item.title}</h6>
                      <span className={`collapse-arrow flex items-center justify-center w-6 h-6 rounded-lg bg-white dark:bg-gray-700`}>
                        <span className="icon-[tabler--chevron-up] text-sm" />
                      </span>
                    </div>
                    <div id={item.id} className={`collapse ${item.open ? "show" : ""}`} data-bs-parent="#collapseCardGroup">
                      <div className="px-4 pb-4 text-sm text-gray-400">
                        Some placeholder content for this accordion panel. Add any HTML as you like.
                      </div>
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
