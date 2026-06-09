import { Metadata } from "next";

export const metadata: Metadata = { title: "Billing" };

const INVOICES = [
  { id: "#56756", date: "Sep 24, 2024", amount: "$29.00", status: "Pending", statusColor: "bg-warning-500/20 text-warning-500" },
  { id: "#56894", date: "Aug 04, 2024", amount: "$29.00", status: "Paid", statusColor: "bg-success-500/20 text-success-500" },
  { id: "#57890", date: "Jun 13, 2024", amount: "$29.00", status: "Paid", statusColor: "bg-success-500/20 text-success-500" },
  { id: "#57980", date: "Apr 03, 2024", amount: "$29.00", status: "Processing...", statusColor: "bg-primary-500/20 text-primary-500" },
];

function CardDropdown() {
  return (
    <div className="relative">
      <button data-bs-toggle="dropdown" className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
        <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
      </button>
      <div className="dropdown-menu min-w-36 py-2 hidden [&.show]:block">
        <a href="#!" className="dropdown-item">Make primary</a>
        <a href="#!" className="dropdown-item">Edit card</a>
        <a href="#!" className="dropdown-item text-danger-500">Remove card</a>
      </div>
    </div>
  );
}

export default function BillingPage() {
  return (
    <>
      {/* Current Plan */}
      <div className="card shadow-card border border-gray-200 dark:border-gray-900">
        <div className="card-body flex flex-wrap items-center justify-between gap-4">
          <div>
            <h5 className="card-title mb-1">Your current plan</h5>
            <p className="text-sm text-gray-400">You are currently on the <strong>Pro</strong> plan. Renews on Jan 1, 2025.</p>
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn btn-sm btn-outline-primary">Cancel Plan</button>
            <button type="button" className="btn btn-sm btn-success">Upgrade Plan</button>
          </div>
        </div>
      </div>

      {/* Payment Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Mastercard */}
        <div className="card shadow-card border border-gray-200 dark:border-gray-900">
          <div className="card-body">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="15" cy="12" r="12" fill="#EA001B" />
                  <circle cx="23" cy="12" r="12" fill="#FF5F00" fillOpacity=".9" />
                  <path d="M19 5.28A11.95 11.95 0 0122.7 12a11.95 11.95 0 01-3.7 6.72A11.95 11.95 0 0115.3 12 11.95 11.95 0 0119 5.28z" fill="#FF5F00" />
                </svg>
              </div>
              <div className="flex items-center gap-2">
                <span className="badge badge-primary text-xs">Primary</span>
                <CardDropdown />
              </div>
            </div>
            <p className="text-lg font-semibold tracking-widest mb-1">•••• •••• •••• 0786</p>
            <p className="text-sm text-gray-400">Expires 09/26</p>
          </div>
        </div>

        {/* Visa */}
        <div className="card shadow-card border border-gray-200 dark:border-gray-900">
          <div className="card-body">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <svg viewBox="0 0 38 24" width="38" height="24" xmlns="http://www.w3.org/2000/svg">
                  <rect width="38" height="24" rx="4" fill="#1A1F71" />
                  <path d="M15.8 16H14l1.1-8h1.8L15.8 16zm-5.3-8l-1.7 5.5-.2-1.1-.6-3.2S8 8 7.1 8H4.1l-.1.3s1 .2 2.1.8l1.8 6.9H10L13 8h-2.5zm14.1 0h-1.9c-.5 0-.8.2-1 .7L18.6 16H21s.3-.9.4-1.1h2.9c.1.3.3 1.1.3 1.1H27L24.6 8zm-2.4 5.2l1.2-3.3.7 3.3H22.2zM17 10.5c0 .8 1.7 1.6 1.7 1.6.9.4 1.3.9 1.3 1.5 0 1.1-1 1.6-2 1.6-1.3 0-1.9-.3-1.9-.3l.3-1.3s.8.4 1.7.4c.5 0 .9-.2.9-.6 0-.8-1.7-1.6-1.7-1.6-.9-.4-1.2-.9-1.2-1.5 0-1.1 1-1.8 2.1-1.8.9 0 1.6.2 1.6.2l-.3 1.2s-.7-.3-1.4-.3c-.6 0-.9.2-.9.6z" fill="#fff" />
                </svg>
              </div>
              <CardDropdown />
            </div>
            <p className="text-lg font-semibold tracking-widest mb-1">•••• •••• •••• 0786</p>
            <p className="text-sm text-gray-400">Expires 09/26</p>
          </div>
        </div>
      </div>

      {/* Invoices */}
      <div className="card shadow-card border border-gray-200 dark:border-gray-900">
        <div className="card-body">
          <h5 className="card-title mb-4">Invoices</h5>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 text-left text-gray-400">
                  <th className="pb-3 font-medium">Invoice</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {INVOICES.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                    <td className="py-3">
                      <a href="#!" className="font-medium text-primary-500 hover:underline">{inv.id}</a>
                    </td>
                    <td className="py-3 text-gray-400">{inv.date}</td>
                    <td className="py-3 font-medium">{inv.amount}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${inv.statusColor}`}>{inv.status}</span>
                    </td>
                    <td className="py-3 text-right">
                      <button type="button" className="text-gray-400 hover:text-primary-500 transition-all">
                        <span className="icon-[tabler--download]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
