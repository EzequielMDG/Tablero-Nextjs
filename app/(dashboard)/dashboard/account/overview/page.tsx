import { Metadata } from "next";

export const metadata: Metadata = { title: "Account Overview" };

export default function AccountOverviewPage() {
  return (
    <>
      {/* Your Photo */}
      <div className="card shadow-card border border-gray-200 dark:border-gray-900">
        <div className="card-body">
          <h5 className="card-title mb-4">Your Photo</h5>
          <div className="flex items-center gap-5">
            <div className="relative shrink-0">
              <img src="/dashboard-img/avatars/m1.jpg" className="w-28 h-28 rounded-full object-cover" alt="Profile photo" />
              <label
                htmlFor="photoUpload"
                className="absolute bottom-0 right-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-primary-600 transition-all"
                title="Update photo"
              >
                <span className="icon-[tabler--pencil] text-sm" />
                <input id="photoUpload" type="file" accept="image/*" className="hidden" />
              </label>
            </div>
            <div>
              <p className="font-semibold">Profile picture</p>
              <p className="text-sm text-gray-400 mt-1">PNG, JPG. Max size 5MB. Minimum 200×200px.</p>
              <label htmlFor="photoUpload" className="btn btn-sm btn-outline-primary mt-3 cursor-pointer">Upload new photo</label>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <div className="card shadow-card border border-gray-200 dark:border-gray-900">
        <div className="card-body">
          <h5 className="card-title mb-4">Profile Information</h5>
          <form id="profile_save">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="form-label">First Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                    <span className="icon-[carbon--user]" />
                  </span>
                  <input type="text" defaultValue="John" className="form-input pl-9 w-full" />
                </div>
              </div>
              <div>
                <label className="form-label">Last Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                    <span className="icon-[carbon--user]" />
                  </span>
                  <input type="text" defaultValue="Doe" className="form-input pl-9 w-full" />
                </div>
              </div>
              <div>
                <label className="form-label">Phone</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                    <span className="icon-[carbon--phone]" />
                  </span>
                  <input type="tel" defaultValue="(+01) 123 456 7890" className="form-input pl-9 w-full" />
                </div>
              </div>
              <div>
                <label className="form-label">
                  Email
                  <span className="text-xs text-warning-500 ml-2">Visible to others</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                    <span className="icon-[carbon--email]" />
                  </span>
                  <input type="email" defaultValue="John@doe.com" className="form-input pl-9 w-full" />
                </div>
              </div>
              <div>
                <label className="form-label">Currency</label>
                <select className="form-select w-full">
                  <option value="usd">USD ($)</option>
                  <option value="eur">Euro (€)</option>
                  <option value="inr">Rupee (₹)</option>
                </select>
              </div>
              <div>
                <label className="form-label">Skills</label>
                <select multiple className="form-select w-full" defaultValue={["bootstrap", "alpine"]}>
                  <option value="bootstrap">Bootstrap</option>
                  <option value="alpine">Alpine JS</option>
                  <option value="tailwind">TailwindCss</option>
                  <option value="angular">Angular</option>
                  <option value="react">ReactJs</option>
                  <option value="vue">VueJs</option>
                  <option value="python">Python</option>
                  <option value="sass">Sass</option>
                  <option value="js">Javascript</option>
                </select>
              </div>
            </div>
            <div className="flex gap-6 mb-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="form-checkbox" defaultChecked />
                <span>Public profile</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="form-checkbox" />
                <span>Available for hire</span>
              </label>
            </div>
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </form>
        </div>
      </div>

      {/* Delete Account */}
      <div className="card shadow-card border border-gray-200 dark:border-gray-900">
        <div className="card-body">
          <h5 className="card-title text-danger-500 mb-2">Delete your account</h5>
          <p className="text-sm text-gray-400 mb-4">
            Once you delete your account, there is no going back. Please be certain before proceeding.
          </p>
          <button type="button" className="btn btn-danger">Delete account</button>
        </div>
      </div>
    </>
  );
}
