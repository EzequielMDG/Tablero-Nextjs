import { Metadata } from "next";

export const metadata: Metadata = { title: "Permissions" };

const NOTIFICATION_ROWS = [
  { type: "Direct messages", call: false, email: true, sms: true },
  { type: "Reminders", call: false, email: true, sms: true },
  { type: "API Limits", call: false, email: true, sms: true },
  { type: "Policy & Community", call: false, email: true, sms: true },
];

export default function PermissionsPage() {
  return (
    <>
      {/* Notifications */}
      <div className="card shadow-card border border-gray-200 dark:border-gray-900">
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <h5 className="card-title">Notifications</h5>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="form-checkbox" id="disableAll" />
              <span className="text-sm">Disable All</span>
            </label>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-800 text-gray-400">
                  <th className="pb-3 font-medium text-left">Type</th>
                  <th className="pb-3 font-medium text-center">Call</th>
                  <th className="pb-3 font-medium text-center">Email</th>
                  <th className="pb-3 font-medium text-center">SMS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {NOTIFICATION_ROWS.map((row) => (
                  <tr key={row.type}>
                    <td className="py-3">{row.type}</td>
                    <td className="py-3">
                      <div className="flex items-center justify-center">
                        <input type="checkbox" className="form-checkbox" defaultChecked={row.call} />
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center justify-center">
                        <input type="checkbox" className="form-checkbox" defaultChecked={row.email} />
                      </div>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center justify-center">
                        <input type="checkbox" className="form-checkbox" defaultChecked={row.sms} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Subscriptions */}
      <div className="card shadow-card border border-gray-200 dark:border-gray-900">
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <h5 className="card-title">Subscriptions</h5>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" role="switch" className="form-switch" />
              <span className="text-sm">Unsubscribe All</span>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40">
            <div>
              <h6 className="font-semibold">Product updates</h6>
              <p className="text-sm text-gray-400 mt-0.5">Changes in our product that related to your account</p>
            </div>
            <label className="cursor-pointer">
              <input type="checkbox" role="switch" className="form-switch" defaultChecked />
            </label>
          </div>
        </div>
      </div>
    </>
  );
}
