import { Metadata } from "next";

export const metadata: Metadata = { title: "Avatars" };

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

const AVATARS = [
  "/dashboard-img/avatars/w1.jpg",
  "/dashboard-img/avatars/m2.jpg",
  "/dashboard-img/avatars/w2.jpg",
  "/dashboard-img/avatars/m3.jpg",
];

export default function AvatarsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Avatars</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Sizing">
            <div className="flex flex-wrap items-end gap-4">
              {[6, 8, 10, 12, 16, 20].map((s) => (
                <img key={s} src={AVATARS[0]} className={`w-${s} h-${s} rounded-full`} alt="" />
              ))}
            </div>
          </UICard>

          <UICard title="Group">
            <div className="flex items-center">
              {AVATARS.map((a, i) => (
                <img key={i} src={a} className={`w-10 h-10 rounded-full border-2 border-white dark:border-gray-900 ${i > 0 ? "-ml-3" : ""}`} alt="" />
              ))}
              <span className="-ml-3 px-3 bg-primary-500 flex items-center text-white text-sm h-10 rounded-full">+4</span>
            </div>
          </UICard>

          <UICard title="Placeholders">
            <div className="flex flex-wrap items-end gap-4">
              {(["primary", "success", "warning", "danger", "info"] as const).map((c, i) => {
                const sizes = ["w-8 h-8 text-sm", "w-10 h-10 text-sm", "w-12 h-12", "w-14 h-14 text-lg", "w-16 h-16 text-lg"];
                return (
                  <div key={c} className={`flex ${sizes[i]} rounded-full font-semibold items-center justify-center bg-${c}-500/20 text-${c}-500`}>
                    JD
                  </div>
                );
              })}
            </div>
          </UICard>

          <UICard title="Status">
            <div className="flex flex-wrap items-center gap-6">
              {(["success", "warning", "danger", "gray"] as const).map((c) => (
                <div key={c} className="flex flex-col items-center gap-2">
                  <span className={`relative block after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-${c}-500 after:block after:absolute after:bottom-0 after:right-0 after:border-2 after:border-white dark:after:border-gray-900`}>
                    <img src={AVATARS[0]} className="w-12 h-12 rounded-full" alt="" />
                  </span>
                  <span className="text-xs text-gray-400">{c === "gray" ? "Offline" : c.charAt(0).toUpperCase() + c.slice(1)}</span>
                </div>
              ))}
            </div>
          </UICard>

          <UICard title="Shape Variants">
            <div className="flex flex-wrap items-center gap-4">
              <img src={AVATARS[0]} className="w-12 h-12 rounded-full" alt="Circle" />
              <img src={AVATARS[1]} className="w-12 h-12 rounded-lg" alt="Rounded" />
              <img src={AVATARS[2]} className="w-12 h-12 rounded-none" alt="Square" />
              <img src={AVATARS[3]} className="w-12 h-12 rounded-[30%]" alt="Squircle" />
            </div>
            <div className="flex gap-2 mt-2 text-xs text-gray-400">
              <span className="w-12 text-center">Circle</span>
              <span className="w-12 text-center">Rounded</span>
              <span className="w-12 text-center">Square</span>
              <span className="w-12 text-center">Squircle</span>
            </div>
          </UICard>

          <UICard title="With Badge">
            <div className="flex flex-wrap items-center gap-6">
              {(["success", "warning", "danger"] as const).map((c) => (
                <div key={c} className="relative inline-block">
                  <img src={AVATARS[0]} className="w-12 h-12 rounded-full" alt="" />
                  <span className={`absolute -top-1 -right-1 w-5 h-5 rounded-full bg-${c}-500 border-2 border-white dark:border-gray-900 flex items-center justify-center text-white text-xs font-semibold`}>3</span>
                </div>
              ))}
            </div>
          </UICard>

        </div>
      </div>
    </div>
  );
}
