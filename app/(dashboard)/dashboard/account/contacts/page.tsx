import { Metadata } from "next";

export const metadata: Metadata = { title: "Contacts" };

const CONTACTS = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: "Nikita Miller",
  email: "nikita@company.com",
  avatar: i % 2 === 0 ? "/dashboard-img/avatars/w1.jpg" : "/dashboard-img/avatars/m2.jpg",
  company: "xyz.inc",
  post: "Front end developer",
}));

export default function ContactsPage() {
  return (
    <div className="card shadow-card border border-gray-200 dark:border-gray-900">
      <div className="card-body">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h5 className="card-title flex items-center gap-2">
            <span className="icon-[carbon--user-multiple] text-xl" /> 24 Contacts
          </h5>
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                <span className="icon-[tabler--search] text-sm" />
              </span>
              <input type="search" placeholder="Search contacts..." className="form-input form-input-sm pl-8 w-44" />
            </div>
            <button type="button" className="btn btn-sm btn-primary !flex items-center">
              <span className="icon-[carbon--user-follow] me-1" /> New Contact
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800 text-left text-gray-400">
                <th className="pb-3 w-8">
                  <input type="checkbox" className="form-checkbox" />
                </th>
                <th className="pb-3 font-medium">Full Name</th>
                <th className="pb-3 font-medium hidden sm:table-cell">Company</th>
                <th className="pb-3 font-medium hidden md:table-cell">Post</th>
                <th className="pb-3 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {CONTACTS.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                  <td className="py-3">
                    <input type="checkbox" className="form-checkbox" />
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <img src={c.avatar} className="w-8 h-8 rounded-full shrink-0" alt="" />
                      <div className="min-w-0">
                        <p className="font-medium truncate">{c.name}</p>
                        <p className="text-xs text-gray-400 truncate">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-gray-500 hidden sm:table-cell">{c.company}</td>
                  <td className="py-3 text-gray-500 hidden md:table-cell">{c.post}</td>
                  <td className="py-3 text-right">
                    <div className="relative inline-block">
                      <button data-bs-toggle="dropdown" className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                        <span className="icon-[carbon--overflow-menu-vertical]" />
                      </button>
                      <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
                        <a href="#!" className="dropdown-item"><span className="icon-[tabler--eye]" /> View</a>
                        <a href="#!" className="dropdown-item"><span className="icon-[tabler--edit]" /> Edit</a>
                        <a href="#!" className="dropdown-item text-danger-500"><span className="icon-[tabler--trash]" /> Delete</a>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-1 mt-5">
          <button className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-40 transition-all" disabled>
            <span className="icon-[tabler--chevron-left] text-sm" />
          </button>
          {[1, 2, 3].map((n) => (
            <button key={n} className={`w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium transition-all ${n === 1 ? "bg-primary-500 text-white" : "bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>{n}</button>
          ))}
          <button className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
            <span className="icon-[tabler--chevron-right] text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
}
