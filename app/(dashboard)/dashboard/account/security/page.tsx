import { Metadata } from "next";

export const metadata: Metadata = { title: "Security" };

export default function SecurityPage() {
  return (
    <div className="card shadow-card border border-gray-200 dark:border-gray-900">
      <div className="card-body flex flex-col gap-6">
        {/* Update Password */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h5 className="card-title">Update Password</h5>
            <a href="#!" className="text-sm text-primary-500 hover:underline">Forget password?</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <form className="md:col-span-2 flex flex-col gap-4">
              {[
                { id: "currentPw", label: "Current password" },
                { id: "newPw", label: "New password" },
                { id: "confirmPw", label: "Confirm new password" },
              ].map((f) => (
                <div key={f.id}>
                  <label htmlFor={f.id} className="form-label">{f.label}</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                      <span className="icon-[carbon--locked]" />
                    </span>
                    <input id={f.id} type="password" className="form-input pl-9 w-full" placeholder="••••••••" />
                  </div>
                </div>
              ))}
              <div>
                <button type="submit" className="btn btn-primary">Update password</button>
              </div>
            </form>
            <div className="md:col-span-1">
              <div className="rounded-lg bg-warning-100 dark:bg-warning-900/30 border border-warning-300 dark:border-warning-700 p-4">
                <p className="font-semibold mb-2 text-warning-700 dark:text-warning-400">Password requirements</p>
                <ul className="list-disc ps-4 space-y-1 text-sm text-warning-700 dark:text-warning-400">
                  <li>Minimum 8 characters</li>
                  <li>At least 1 special character</li>
                  <li>At least 2 numbers</li>
                  <li>Can&apos;t be the same as a previous password</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-gray-100 dark:border-gray-800" />

        {/* 2-Step Auth */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h6 className="font-semibold mb-1">2-Step Authentication</h6>
            <p className="text-sm text-gray-400 max-w-lg">
              Protects you against password theft by requesting an authentication code via SMS on every login.
            </p>
          </div>
          <label className="cursor-pointer shrink-0">
            <input id="two-factor-auth" type="checkbox" role="switch" className="form-switch" defaultChecked />
          </label>
        </div>

        <hr className="border-gray-100 dark:border-gray-800" />

        {/* Password Expiry */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h6 className="font-semibold mb-1">Password Expiry Policy</h6>
            <p className="text-sm text-gray-400 max-w-lg">
              Protected against data leaks and password theft by requiring periodic password updates.
            </p>
          </div>
          <label className="cursor-pointer shrink-0">
            <input id="ask-pass-update" type="checkbox" role="switch" className="form-switch" />
          </label>
        </div>
      </div>
    </div>
  );
}
