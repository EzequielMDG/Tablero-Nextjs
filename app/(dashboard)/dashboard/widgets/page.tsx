import { Metadata } from "next";

export const metadata: Metadata = { title: "Widgets" };

/* ──────────────────────────────── helpers ──────────────────────────────── */
function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`shadow-card border border-gray-200 dark:border-gray-900 bg-white dark:bg-gray-900 rounded-lg ${className}`}>
      {children}
    </div>
  );
}
function CardHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
      <h5 className="text-lg font-semibold">{title}</h5>
      {action}
    </div>
  );
}
function Bar({ value, color, bg }: { value: number; color: string; bg: string }) {
  return (
    <div className={`h-1 flex-grow ${bg} rounded-full overflow-hidden`}>
      <div className={`h-1 ${color} rounded-full`} style={{ width: `${value}%` }} />
    </div>
  );
}
function Circle({ value, color = "text-primary-500", bg = "text-primary-500/20", size = "w-14 h-14" }: {
  value: number; color?: string; bg?: string; size?: string;
}) {
  return (
    <div className={`relative inline-flex items-center justify-center ${size}`}>
      <svg className={`${size} -rotate-90`} viewBox="0 0 36 36">
        <path className={`${bg} stroke-current`} strokeWidth="3" fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <path className={`${color} stroke-current`} strokeWidth="3" fill="none" strokeLinecap="round"
          strokeDasharray={`${value}, 100`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
      </svg>
      <span className="absolute text-xs font-semibold">{value}%</span>
    </div>
  );
}
const AVATARS = ["/dashboard-img/avatars/w1.jpg", "/dashboard-img/avatars/m2.jpg", "/dashboard-img/avatars/w2.jpg", "/dashboard-img/avatars/m3.jpg"];
function AvatarGroup({ n = 3 }: { n?: number }) {
  return (
    <div className="flex">
      {AVATARS.slice(0, n).map((a, i) => (
        <img key={i} src={a} className={`w-7 h-7 rounded-full border-2 border-white dark:border-gray-900 ${i > 0 ? "-ml-2" : ""}`} alt="" />
      ))}
    </div>
  );
}
function RowMenu() {
  return (
    <div className="relative">
      <button data-bs-toggle="dropdown" className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
        <span className="icon-[carbon--overflow-menu-vertical]" />
      </button>
      <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
        <a href="#!" className="dropdown-item"><span className="icon-[tabler--eye] me-2" />View</a>
        <a href="#!" className="dropdown-item"><span className="icon-[tabler--edit] me-2" />Edit</a>
        <a href="#!" className="dropdown-item text-danger-500"><span className="icon-[tabler--trash] me-2" />Delete</a>
      </div>
    </div>
  );
}

/* ──────────────────────────────── page ──────────────────────────────── */
export default function WidgetsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Widgets</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6 flex flex-col gap-8">

        {/* ───── STATS ───── */}
        <section>
          <h5 className="text-base font-semibold text-gray-400 uppercase tracking-wider mb-4">Stats Widgets</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {/* Horizontal gradient icon */}
            <Card className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-tl from-primary-500 to-purple-500 flex items-center justify-center text-white shrink-0">
                <span className="icon-[tabler--shopping-bag] text-xl" />
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-sm text-gray-400">Total Sales</p>
                <p className="text-2xl font-bold">4,982</p>
              </div>
              <span className="shrink-0 text-sm text-success-500 flex items-center gap-0.5">
                <span className="icon-[tabler--arrow-up-right]" /> 12%
              </span>
            </Card>

            {/* Vertical with badge icon */}
            <Card className="p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-full bg-success-500/20 text-success-500 flex items-center justify-center">
                  <span className="icon-[tabler--basket-dollar] text-xl" />
                </div>
                <span className="badge badge-success !inline-flex items-center text-xs">+145%</span>
              </div>
              <p className="text-2xl font-bold mt-1">4,565</p>
              <p className="text-sm text-gray-400">Total Revenue <span className="text-success-500">↑</span> vs Last Week</p>
            </Card>

            {/* Centered with decorations */}
            <Card className="p-4 text-center relative overflow-hidden">
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-lg rotate-[25deg] bg-primary-500/20" />
              <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-lg bg-primary-500/20" />
              <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white mx-auto mb-2">
                <span className="icon-[tabler--shopping-bag] text-xl" />
              </div>
              <p className="text-2xl font-bold">4,565</p>
              <p className="text-sm text-gray-400">Total Sales</p>
              <p className="text-xs text-success-500 mt-1">↑ 145% vs last week</p>
            </Card>

            {/* Progress bar */}
            <Card className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-400">Monthly Sales Goal</p>
                <span className="text-xs px-2 py-0.5 rounded bg-info-500 text-white">34%</span>
              </div>
              <p className="text-2xl font-bold mb-3">$12,840</p>
              <div className="h-1 w-full rounded-full bg-info-500/20 overflow-hidden">
                <div className="h-1 rounded-full bg-info-500" style={{ width: "34%" }} />
              </div>
              <p className="text-xs text-gray-400 mt-2">$8,500 remaining to goal</p>
            </Card>

            {/* Circle progress */}
            <Card className="p-4 flex items-center gap-4">
              <Circle value={39} />
              <div>
                <p className="text-sm text-gray-400">Sales Goal</p>
                <p className="text-2xl font-bold">39%</p>
                <p className="text-xs text-gray-400">of $50,000 target</p>
              </div>
            </Card>

            {/* Mini stat grid */}
            <Card className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "New Users", value: "1,284", color: "text-primary-500", icon: "icon-[tabler--user-plus]" },
                  { label: "Revenue", value: "$9.4k", color: "text-success-500", icon: "icon-[tabler--currency-dollar]" },
                  { label: "Orders", value: "342", color: "text-warning-500", icon: "icon-[tabler--shopping-cart]" },
                  { label: "Bounce", value: "24%", color: "text-danger-500", icon: "icon-[tabler--chart-bar]" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col gap-1">
                    <span className={`${s.icon} ${s.color} text-lg`} />
                    <p className="text-base font-bold">{s.value}</p>
                    <p className="text-xs text-gray-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </Card>

          </div>
        </section>

        {/* ───── PROJECT CARDS ───── */}
        <section>
          <h5 className="text-base font-semibold text-gray-400 uppercase tracking-wider mb-4">Project Widgets</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {/* Project with logo */}
            <Card className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500">
                  <span className="icon-[tabler--brand-figma] text-xl" />
                </div>
                <span className="badge badge-success text-xs">Active</span>
              </div>
              <h6 className="font-semibold mb-0.5">UI Design System</h6>
              <p className="text-xs text-gray-400 mb-3">Component library & design tokens</p>
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Progress</span><span>30%</span>
                </div>
                <div className="h-1 rounded-full bg-warning-500/20 overflow-hidden">
                  <div className="h-1 rounded-full bg-warning-500" style={{ width: "30%" }} />
                </div>
              </div>
              <div className="flex gap-2 text-xs text-gray-400">
                <div className="flex-1 border border-dashed border-gray-200 dark:border-gray-700 rounded p-2">
                  <p className="font-medium text-gray-700 dark:text-gray-300">Jun 30</p>
                  <p>Due Date</p>
                </div>
                <div className="flex-1 border border-dashed border-gray-200 dark:border-gray-700 rounded p-2">
                  <p className="font-medium text-gray-700 dark:text-gray-300">$12k</p>
                  <p>Budget</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3">
                <AvatarGroup />
                <RowMenu />
              </div>
            </Card>

            {/* Project with image */}
            <Card className="overflow-hidden">
              <img src="/dashboard-img/900x600/3.jpg" className="w-full h-32 object-cover" alt="" />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h6 className="font-semibold">Mobile App Redesign</h6>
                    <p className="text-xs text-gray-400">iOS & Android</p>
                  </div>
                  <RowMenu />
                </div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Progress</span><span>65%</span>
                </div>
                <div className="h-1 rounded-full bg-success-500/20 overflow-hidden mb-3">
                  <div className="h-1 rounded-full bg-success-500" style={{ width: "65%" }} />
                </div>
                <div className="flex items-center justify-between">
                  <AvatarGroup />
                  <span className="text-xs text-gray-400">Due Jul 15</span>
                </div>
              </div>
            </Card>

            {/* Project list */}
            <Card>
              <CardHeader title="Projects" action={<button className="btn btn-sm btn-primary !flex items-center"><span className="icon-[tabler--plus] me-1" />New</button>} />
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {[
                  { name: "Dashboard Redesign", progress: 80, color: "bg-success-500" },
                  { name: "API Integration", progress: 45, color: "bg-warning-500" },
                  { name: "Mobile App", progress: 20, color: "bg-danger-500" },
                ].map((p) => (
                  <div key={p.name} className="flex items-center gap-3 px-4 py-3">
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-medium truncate">{p.name}</p>
                      <div className="h-1 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden mt-1">
                        <div className={`h-1 rounded-full ${p.color}`} style={{ width: `${p.progress}%` }} />
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 shrink-0">{p.progress}%</span>
                  </div>
                ))}
              </div>
            </Card>

          </div>
        </section>

        {/* ───── USER WIDGETS ───── */}
        <section>
          <h5 className="text-base font-semibold text-gray-400 uppercase tracking-wider mb-4">User Widgets</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {/* Centered profile */}
            <Card className="p-4 text-center">
              <img src={AVATARS[0]} className="w-20 h-20 rounded-full mx-auto mb-2" alt="" />
              <h6 className="font-semibold">Natasha Vlahovic</h6>
              <p className="text-xs text-gray-400 mb-1">UI/UX Designer</p>
              <p className="text-xs text-warning-500 flex items-center justify-center gap-1 mb-3">
                <span className="w-2 h-2 bg-warning-500 rounded-full" /> Away
              </p>
              <div className="flex justify-center gap-3 text-center text-xs mb-3">
                <div><p className="font-bold text-sm">248</p><p className="text-gray-400">Posts</p></div>
                <div><p className="font-bold text-sm">1.2k</p><p className="text-gray-400">Followers</p></div>
                <div><p className="font-bold text-sm">391</p><p className="text-gray-400">Following</p></div>
              </div>
              <button className="btn btn-sm btn-primary !rounded-full px-6">Follow</button>
            </Card>

            {/* Horizontal with dropdown */}
            <Card>
              <CardHeader title="Team Members" />
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {[
                  { name: "John Brown", role: "Developer", avatar: AVATARS[1], status: "bg-success-500" },
                  { name: "Natasha V.", role: "Designer", avatar: AVATARS[0], status: "bg-warning-500" },
                  { name: "Adam Milne", role: "Manager", avatar: AVATARS[3], status: "bg-gray-400" },
                ].map((u) => (
                  <div key={u.name} className="flex items-center gap-3 px-4 py-3">
                    <div className="relative shrink-0">
                      <img src={u.avatar} className="w-10 h-10 rounded-full" alt="" />
                      <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 ${u.status} rounded-full border-2 border-white dark:border-gray-900`} />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-medium truncate">{u.name}</p>
                      <p className="text-xs text-gray-400">{u.role}</p>
                    </div>
                    <button className="btn btn-xs btn-outline-primary shrink-0">Follow</button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Cover image profile */}
            <Card className="p-1">
              <img src="/dashboard-img/900x600/1.jpg" className="rounded-lg w-full h-28 object-cover" alt="" />
              <div className="px-4 pb-4">
                <div className="flex items-end gap-3 -mt-8 mb-3">
                  <div className="relative">
                    <img src={AVATARS[2]} className="w-16 h-16 rounded-full border-4 border-white dark:border-gray-900" alt="" />
                    <span className="absolute bottom-1 right-1 w-3 h-3 bg-success-500 rounded-full border-2 border-white dark:border-gray-900" />
                  </div>
                  <div>
                    <h6 className="font-semibold">Sharmila Taigor</h6>
                    <p className="text-xs text-gray-400">Product Manager</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 text-xs">Building products that matter and leading teams to create exceptional user experiences.</p>
                <div className="flex gap-2 mt-3">
                  <button className="btn btn-sm btn-primary flex-1">Follow</button>
                  <button className="btn btn-sm btn-outline-gray flex-1">Message</button>
                </div>
              </div>
            </Card>

          </div>
        </section>

        {/* ───── TABLE WIDGETS ───── */}
        <section>
          <h5 className="text-base font-semibold text-gray-400 uppercase tracking-wider mb-4">Table Widgets</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Top products */}
            <Card className="overflow-hidden">
              <CardHeader title="Top Products" action={<a href="#!" className="text-sm text-primary-500 hover:underline">View all</a>} />
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-gray-400 bg-gray-50 dark:bg-white/[.03]">
                    <tr>
                      <th className="px-4 py-3 font-medium">Product</th>
                      <th className="px-4 py-3 font-medium">Price</th>
                      <th className="px-4 py-3 font-medium">Sold</th>
                      <th className="px-4 py-3 font-medium">Change</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {[
                      { img: "/dashboard-img/900x600/1.jpg", name: "Product A", price: "$29", sold: 142, up: true },
                      { img: "/dashboard-img/900x600/2.jpg", name: "Product B", price: "$49", sold: 98, up: false },
                      { img: "/dashboard-img/900x600/3.jpg", name: "Product C", price: "$19", sold: 210, up: true },
                      { img: "/dashboard-img/900x600/4.jpg", name: "Product D", price: "$99", sold: 54, up: false },
                    ].map((p) => (
                      <tr key={p.name} className="even:bg-gray-50 dark:even:bg-black">
                        <td className="px-4 py-2 flex items-center gap-2">
                          <img src={p.img} className="w-10 h-10 rounded object-cover shrink-0" alt="" />
                          <span className="truncate">{p.name}</span>
                        </td>
                        <td className="px-4 py-2">{p.price}</td>
                        <td className="px-4 py-2">{p.sold}</td>
                        <td className="px-4 py-2">
                          <span className={`inline-flex items-center gap-0.5 text-xs px-2 py-0.5 rounded text-white ${p.up ? "bg-success-500" : "bg-danger-500"}`}>
                            <span className={`icon-[tabler--${p.up ? "arrow-up" : "arrow-down"}] text-xs`} />
                            {p.up ? "4.2%" : "1.8%"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Social media traffic */}
            <Card className="overflow-hidden">
              <CardHeader title="Social Media Traffic" />
              <div className="px-4 py-3 flex flex-col gap-4">
                {[
                  { name: "Instagram", icon: "icon-[tabler--brand-instagram]", val: 68, color: "bg-pink-500", iconColor: "text-pink-500" },
                  { name: "Facebook", icon: "icon-[tabler--brand-facebook]", val: 45, color: "bg-blue-500", iconColor: "text-blue-500" },
                  { name: "Twitter/X", icon: "icon-[tabler--brand-twitter]", val: 82, color: "bg-primary-500", iconColor: "text-primary-500" },
                  { name: "LinkedIn", icon: "icon-[tabler--brand-linkedin]", val: 31, color: "bg-info-500", iconColor: "text-info-500" },
                ].map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <span className={`${s.icon} text-xl ${s.iconColor} shrink-0`} />
                    <div className="flex-grow flex items-center gap-2">
                      <span className="text-sm w-20 shrink-0">{s.name}</span>
                      <div className={`h-1 flex-grow ${s.color}/20 rounded-full overflow-hidden`}>
                        <div className={`h-1 ${s.color} rounded-full`} style={{ width: `${s.val}%` }} />
                      </div>
                      <span className="text-xs text-gray-400 w-8 text-right">{s.val}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

          </div>
        </section>

        {/* ───── OTHER WIDGETS ───── */}
        <section>
          <h5 className="text-base font-semibold text-gray-400 uppercase tracking-wider mb-4">Other Widgets</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

            {/* Tasks */}
            <Card>
              <CardHeader title="Tasks" action={<span className="text-sm text-gray-400">3/5 done</span>} />
              <div className="px-4 pt-3 pb-2">
                <div className="h-1.5 rounded-full bg-success-500/20 overflow-hidden mb-3">
                  <div className="h-1.5 rounded-full bg-success-500" style={{ width: "60%" }} />
                </div>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {[
                  { task: "Design new UI components", done: false },
                  { task: "Write API documentation", done: false },
                  { task: "Fix login bug", done: true },
                  { task: "Deploy staging build", done: true },
                  { task: "Code review PR #42", done: true },
                ].map((t) => (
                  <label key={t.task} className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                    <input type="checkbox" defaultChecked={t.done} className="form-checkbox peer !rounded-full before:!rounded-full after:!rounded-full shrink-0" />
                    <span className={`text-sm ${t.done ? "line-through text-gray-400" : ""}`}>{t.task}</span>
                  </label>
                ))}
              </div>
            </Card>

            {/* Budget */}
            <Card>
              <CardHeader title="Budget Overview" />
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {[
                  { label: "Expenses", amount: "$2,375", pct: 74, color: "bg-primary-500", up: true, change: "+14.5%" },
                  { label: "Savings", amount: "$875", pct: 25, color: "bg-success-500", up: true, change: "+2.75%" },
                  { label: "Bills", amount: "$524", pct: 12, color: "bg-danger-500", up: false, change: "-1.25%" },
                ].map((b) => (
                  <div key={b.label} className="flex items-center gap-3 px-4 py-3">
                    <div className={`w-8 h-8 rounded-md ${b.color}/10 flex items-center justify-center shrink-0`}>
                      <span className={`icon-[tabler--${b.label === "Expenses" ? "receipt" : b.label === "Savings" ? "piggy-bank" : "file-invoice"}] text-sm ${b.color.replace("bg-", "text-")}`} />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between text-sm mb-1">
                        <span>{b.label}</span>
                        <span className="font-medium">{b.amount}</span>
                      </div>
                      <Bar value={b.pct} color={b.color} bg={`${b.color}/20`} />
                    </div>
                    <span className={`text-xs shrink-0 ${b.up ? "text-success-500" : "text-danger-500"}`}>{b.change}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader title="Notifications" action={<a href="#!" className="text-xs text-primary-500">Mark all read</a>} />
              <div className="h-64 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800">
                {[
                  { name: "John Brown", msg: "Sent you a message", time: "2m ago", avatar: AVATARS[1], unread: true },
                  { name: "Natasha V.", msg: "Commented on your post", time: "15m ago", avatar: AVATARS[0], unread: true },
                  { name: "System", msg: "Scheduled maintenance tonight", time: "1h ago", avatar: null, unread: false },
                  { name: "Adam Milne", msg: "Liked your project", time: "2h ago", avatar: AVATARS[3], unread: false },
                  { name: "Sharmila T.", msg: "Tagged you in a comment", time: "5h ago", avatar: AVATARS[2], unread: false },
                ].map((n, i) => (
                  <div key={i} className={`flex items-start gap-3 px-4 py-3 ${n.unread ? "bg-primary-500/5" : ""}`}>
                    {n.avatar ? (
                      <div className="relative shrink-0">
                        <img src={n.avatar} className="w-8 h-8 rounded-full" alt="" />
                        {n.unread && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success-500 rounded-full border-2 border-white dark:border-gray-900" />}
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0">
                        <span className="icon-[tabler--bell] text-sm" />
                      </div>
                    )}
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-medium truncate">{n.name}</p>
                      <p className="text-xs text-gray-400 truncate">{n.msg}</p>
                      <p className="text-xs text-gray-300 dark:text-gray-600">{n.time}</p>
                    </div>
                    {n.unread && <span className="w-2 h-2 bg-primary-500 rounded-full shrink-0 mt-1.5" />}
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader title="Recent Activity" />
              <div className="px-4 py-3">
                <ol className="relative space-y-4">
                  {[
                    { icon: "icon-[tabler--git-commit]", color: "bg-primary-500/10 text-primary-500", title: "Pushed 3 commits", desc: "to main branch", time: "2h ago" },
                    { icon: "icon-[tabler--message-circle]", color: "bg-success-500/10 text-success-500", title: "New comment", desc: "on task #42 by Adam", time: "5h ago" },
                    { icon: "icon-[tabler--user-plus]", color: "bg-info-500/10 text-info-500", title: "Team member added", desc: "Sharmila joined project", time: "1d ago" },
                    { icon: "icon-[tabler--circle-check]", color: "bg-warning-500/10 text-warning-500", title: "Milestone reached", desc: "API integration done", time: "2d ago" },
                  ].map((a, i, arr) => (
                    <li key={i} className={`flex gap-3 ${i < arr.length - 1 ? "pb-4 before:content-[''] before:absolute before:left-4 before:mt-8 before:border-l before:border-dashed before:border-gray-200 dark:before:border-gray-700" : ""}`} style={{ height: i < arr.length - 1 ? "auto" : undefined }}>
                      <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${a.color}`}>
                        <span className={`${a.icon} text-sm`} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{a.title}</p>
                        <p className="text-xs text-gray-400">{a.desc}</p>
                        <p className="text-xs text-gray-300 dark:text-gray-600">{a.time}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Card>

            {/* Top customers */}
            <Card>
              <CardHeader title="Top Customers" action={<a href="#!" className="text-xs text-primary-500">View all</a>} />
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {[
                  { name: "John Brown", location: "New York, US", amount: "$4,200", avatar: AVATARS[1] },
                  { name: "Natasha V.", location: "London, UK", amount: "$3,850", avatar: AVATARS[0] },
                  { name: "Adam Milne", location: "Sydney, AU", amount: "$2,490", avatar: AVATARS[3] },
                  { name: "Sharmila T.", location: "Mumbai, IN", amount: "$1,980", avatar: AVATARS[2] },
                  { name: "Will Smith", location: "Toronto, CA", amount: "$1,250", avatar: AVATARS[1] },
                ].map((c) => (
                  <div key={c.name} className="flex items-center gap-3 px-4 py-3">
                    <img src={c.avatar} className="w-8 h-8 rounded-full shrink-0" alt="" />
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-medium truncate">{c.name}</p>
                      <p className="text-xs text-gray-400 truncate">{c.location}</p>
                    </div>
                    <span className="text-sm font-semibold shrink-0 text-success-500">{c.amount}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Upcoming events */}
            <Card>
              <CardHeader title="Upcoming Events" action={<button className="btn btn-xs btn-outline-primary">+ Add</button>} />
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {[
                  { day: "07", month: "Jun", title: "Tech Conference", range: "Jun 7–10, 2025", color: "bg-info-500/20 text-info-600 dark:text-info-400" },
                  { day: "21", month: "Jun", title: "Team Meeting", range: "Jun 21 at 4:00 PM", color: "bg-warning-500/20 text-warning-600 dark:text-warning-400" },
                  { day: "04", month: "Jul", title: "Product Launch", range: "Jul 4 at 10:00 AM", color: "bg-success-500/20 text-success-600 dark:text-success-400" },
                  { day: "15", month: "Jul", title: "Website Redesign Due", range: "Jul 15, 2025", color: "bg-primary-500/20 text-primary-600 dark:text-primary-400" },
                ].map((e) => (
                  <div key={e.title} className="flex items-center gap-3 px-4 py-3">
                    <div className={`w-12 h-12 rounded-lg ${e.color} flex flex-col items-center justify-center shrink-0`}>
                      <span className="text-lg font-bold leading-none">{e.day}</span>
                      <span className="text-[10px]">{e.month}</span>
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-medium truncate">{e.title}</p>
                      <p className="text-xs text-gray-400">{e.range}</p>
                    </div>
                    <span className="icon-[tabler--chevron-right] text-gray-400 shrink-0" />
                  </div>
                ))}
              </div>
            </Card>

          </div>
        </section>

      </div>
    </div>
  );
}
