import { Metadata } from "next";

export const metadata: Metadata = { title: "Dropdown" };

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

export default function DropdownPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Dropdown</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Default">
            <div className="relative inline-block">
              <button className="btn btn-primary" data-bs-toggle="dropdown">Dropdown <span className="icon-[tabler--chevron-down] ms-1" /></button>
              <div className="dropdown-menu min-w-36 py-2 hidden [&.show]:block">
                <a href="#!" className="dropdown-item">Action</a>
                <a href="#!" className="dropdown-item">Another action</a>
                <a href="#!" className="dropdown-item">Something else here</a>
              </div>
            </div>
          </UICard>

          <UICard title="With Icons">
            <div className="relative inline-block">
              <button className="btn btn-outline-primary" data-bs-toggle="dropdown">Options <span className="icon-[tabler--chevron-down] ms-1" /></button>
              <div className="dropdown-menu min-w-40 py-2 hidden [&.show]:block">
                <a href="#!" className="dropdown-item"><span className="icon-[tabler--eye] me-2" /> View</a>
                <a href="#!" className="dropdown-item"><span className="icon-[tabler--edit] me-2" /> Edit</a>
                <a href="#!" className="dropdown-item"><span className="icon-[tabler--copy] me-2" /> Duplicate</a>
                <hr className="border-gray-100 dark:border-gray-800 my-1" />
                <a href="#!" className="dropdown-item text-danger-500"><span className="icon-[tabler--trash] me-2" /> Delete</a>
              </div>
            </div>
          </UICard>

          <UICard title="Direction Variants">
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Dropdown", dir: "dropdown" },
                { label: "Dropup", dir: "dropup" },
                { label: "Dropend", dir: "dropend" },
              ].map((d) => (
                <div key={d.dir} className={`relative inline-block ${d.dir}`}>
                  <button className="btn btn-gray" data-bs-toggle="dropdown">{d.label} <span className="icon-[tabler--chevron-down] ms-1" /></button>
                  <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
                    <a href="#!" className="dropdown-item">Action</a>
                    <a href="#!" className="dropdown-item">Another action</a>
                  </div>
                </div>
              ))}
            </div>
          </UICard>

          <UICard title="Icon Only">
            <div className="flex gap-3 flex-wrap">
              {(["primary", "success", "warning", "danger"] as const).map((c) => (
                <div key={c} className="relative inline-block">
                  <button className={`btn btn-${c} !p-0 w-9 h-9 flex items-center justify-center`} data-bs-toggle="dropdown">
                    <span className="icon-[carbon--overflow-menu-vertical]" />
                  </button>
                  <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
                    <a href="#!" className="dropdown-item"><span className="icon-[tabler--share] me-2" />Share</a>
                    <a href="#!" className="dropdown-item"><span className="icon-[tabler--mail] me-2" />Email</a>
                    <a href="#!" className="dropdown-item"><span className="icon-[tabler--star] me-2" />Favorite</a>
                  </div>
                </div>
              ))}
            </div>
          </UICard>

          <UICard title="Split Button">
            <div className="flex gap-3 flex-wrap">
              {(["primary", "success", "danger"] as const).map((c) => (
                <div key={c} className="flex">
                  <button className={`btn btn-${c} !rounded-tr-none !rounded-br-none`}>Action</button>
                  <div className="relative">
                    <button className={`btn btn-${c} !rounded-tl-none !rounded-bl-none !px-2 border-l border-white/20`} data-bs-toggle="dropdown">
                      <span className="icon-[tabler--chevron-down] text-lg leading-none" />
                    </button>
                    <ul className="dropdown-menu py-2 hidden [&.show]:block min-w-36">
                      <li><a href="#!" className="dropdown-item">Action</a></li>
                      <li><a href="#!" className="dropdown-item">Another action</a></li>
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </UICard>

          <div className="md:col-span-2">
            <UICard title="Mega Dropdown">
              <div className="relative">
                <button className="btn btn-primary" data-bs-toggle="dropdown" data-bs-display="static">Mega Dropdown <span className="icon-[tabler--chevron-down] ms-1" /></button>
                <div className="dropdown-menu w-full p-4 hidden [&.show]:block mt-1">
                  <div className="flex flex-wrap -mx-2">
                    {[
                      { heading: "Dashboard", links: ["Analytics", "CRM", "Ecommerce"] },
                      { heading: "Apps", links: ["Calendar", "Chat", "Inbox"] },
                      { heading: "Pages", links: ["Alerts", "Buttons", "Cards"] },
                    ].map((col) => (
                      <div key={col.heading} className="w-full md:w-1/3 px-2 mb-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-4 pt-2 pb-1">{col.heading}</p>
                        {col.links.map((link) => (
                          <a key={link} href="#!" className="dropdown-item">{link}</a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </UICard>
          </div>

        </div>
      </div>
    </div>
  );
}
