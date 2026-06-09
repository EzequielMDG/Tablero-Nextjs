import { Metadata } from "next";

export const metadata: Metadata = { title: "Form Elements" };

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="card-body flex flex-col gap-3">{children}</div>
    </div>
  );
}

export default function FormsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Form Elements</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Input Sizes */}
          <Card title="Input">
            <input type="text" placeholder="Small input" className="form-input form-input-sm w-full" />
            <input type="text" placeholder="Default input" className="form-input w-full" />
            <input type="text" placeholder="Large input" className="form-input form-input-lg w-full" />
          </Card>

          {/* Input with Icons */}
          <Card title="Input icon">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-400 peer-focus:text-primary-500 pointer-events-none">
                <span className="icon-[tabler--mail] text-sm" />
              </span>
              <input type="email" placeholder="Small with icon" className="peer form-input form-input-sm !ps-7 w-full" />
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 peer-focus:text-primary-500 pointer-events-none">
                <span className="icon-[tabler--mail]" />
              </span>
              <input type="email" placeholder="Default with icon" className="peer form-input !ps-9 w-full" />
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 peer-focus:text-primary-500 pointer-events-none">
                <span className="icon-[tabler--mail] text-lg" />
              </span>
              <input type="email" placeholder="Large with icon" className="peer form-input form-input-lg !ps-10 w-full" />
            </div>
          </Card>

          {/* Input Status */}
          <Card title="Input Status">
            <input type="text" placeholder="Disabled input" className="form-input w-full" disabled />
            <input type="text" defaultValue="Read-only value" className="form-input w-full" readOnly />
          </Card>

          {/* Textarea */}
          <Card title="Textarea">
            <textarea rows={3} placeholder="Default textarea..." className="form-input w-full" />
            <textarea rows={3} placeholder="Disabled textarea..." className="form-input w-full" disabled />
          </Card>

          {/* Checkbox */}
          <Card title="Checkbox">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="form-checkbox" />
              <span>Default checkbox</span>
            </label>
            <label className="flex items-center gap-3 cursor-not-allowed">
              <input type="checkbox" className="form-checkbox" disabled />
              <span className="opacity-50">Disabled checkbox</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="form-checkbox" defaultChecked />
              <span>Checked checkbox</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" className="form-checkbox before:!w-5 before:!h-5 after:!w-5 after:!h-5 !w-5 !h-5 !rounded-full" />
              <span>Circle checkbox</span>
            </label>
          </Card>

          {/* Radio buttons */}
          <Card title="Radio buttons">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="radio1" className="form-radio" />
              <span>Default radio</span>
            </label>
            <label className="flex items-center gap-3 cursor-not-allowed">
              <input type="radio" name="radio1" className="form-radio" disabled />
              <span className="opacity-50">Disabled radio</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="radio1" className="form-radio" defaultChecked />
              <span>Checked radio</span>
            </label>
          </Card>

          {/* Switch */}
          <Card title="Switch">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" role="switch" className="form-switch" />
              <span>Default switch</span>
            </label>
            <label className="flex items-center gap-3 cursor-not-allowed">
              <input type="checkbox" role="switch" className="form-switch" disabled />
              <span className="opacity-50">Disabled switch</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" role="switch" className="form-switch" defaultChecked />
              <span>Checked switch</span>
            </label>
          </Card>

          {/* Select */}
          <Card title="Select">
            <select className="form-select form-select-sm w-full">
              <option>Small select</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
            <select className="form-select w-full">
              <option>Default select</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
            <select className="form-select form-select-lg w-full">
              <option>Large select</option>
              <option>Option 2</option>
              <option>Option 3</option>
            </select>
            <select className="form-select w-full" disabled>
              <option>Disabled select</option>
            </select>
          </Card>

          {/* Radio Group (Price Selection) */}
          <div className="md:col-span-2">
            <div className="card shadow-card border border-gray-200 dark:border-gray-900 overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                <h5 className="text-lg font-semibold">Radio Group</h5>
              </div>
              <div className="card-body">
                <div className="flex flex-wrap -mx-2">
                  {[
                    { id: "plan-basic", label: "Basic", price: "$9", per: "Monthly" },
                    { id: "plan-pro", label: "Pro", price: "$19", per: "Monthly" },
                    { id: "plan-enterprise", label: "Enterprise", price: "$49", per: "Monthly" },
                  ].map((plan, i) => (
                    <div key={plan.id} className="w-full md:w-1/3 px-2 mb-3">
                      <label htmlFor={plan.id} className="block cursor-pointer">
                        <input type="radio" name="pricePlan" id={plan.id} className="appearance-none peer" defaultChecked={i === 0} />
                        <div className="p-4 rounded-lg border border-dashed border-gray-300 dark:border-gray-700 peer-checked:border-primary-500 peer-checked:text-primary-500 transition-all">
                          <p className="font-semibold text-sm mb-1">{plan.label}</p>
                          <p className="text-xl font-semibold">
                            {plan.price} <small className="text-sm font-normal text-gray-400">/ {plan.per}</small>
                          </p>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
