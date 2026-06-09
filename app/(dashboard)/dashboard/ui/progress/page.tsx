import { Metadata } from "next";

export const metadata: Metadata = { title: "Progress" };

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4 flex flex-col gap-3">{children}</div>
    </div>
  );
}

function ProgressBar({ value, color = "bg-primary-500", height = "h-2" }: { value: number; color?: string; height?: string }) {
  return (
    <div className={`w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden ${height}`}>
      <div className={`${height} rounded-full ${color}`} style={{ width: `${value}%` }} />
    </div>
  );
}

function CircleProgress({ value, color = "text-primary-500", bg = "text-primary-500/20" }: { value: number; color?: string; bg?: string }) {
  const dash = `${value}, 100`;
  return (
    <div className="relative inline-flex items-center justify-center w-20 h-20">
      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 36 36">
        <path className={`${bg} stroke-current`} strokeWidth="3" fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <path className={`${color} stroke-current`} strokeWidth="3" fill="none" strokeLinecap="round"
          strokeDasharray={dash}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
      </svg>
      <span className="absolute text-sm font-semibold">{value}%</span>
    </div>
  );
}

export default function ProgressPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Progress</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Default">
            {(["bg-success-500", "bg-info-500", "bg-warning-500", "bg-danger-500"] as const).map((c, i) => (
              <ProgressBar key={c} value={[25, 50, 75, 100][i]} color={c} />
            ))}
          </UICard>

          <UICard title="Height Variants">
            <ProgressBar value={45} color="bg-primary-500" height="h-0.5" />
            <ProgressBar value={60} color="bg-success-500" height="h-1" />
            <ProgressBar value={75} color="bg-warning-500" height="h-2" />
            <ProgressBar value={80} color="bg-danger-500" height="h-3" />
            <ProgressBar value={90} color="bg-info-500" height="h-4" />
          </UICard>

          <UICard title="With Label (Above)">
            {[
              { value: 65, color: "bg-primary-500", label: "Primary" },
              { value: 80, color: "bg-success-500", label: "Success" },
              { value: 45, color: "bg-warning-500", label: "Warning" },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm">{item.label}</span>
                  <span className="text-sm text-gray-400">{item.value}%</span>
                </div>
                <ProgressBar value={item.value} color={item.color} />
              </div>
            ))}
          </UICard>

          <UICard title="With Label (Inside)">
            {[
              { value: 65, color: "bg-primary-500", label: "65%" },
              { value: 80, color: "bg-success-500", label: "80%" },
              { value: 45, color: "bg-warning-500", label: "45%" },
            ].map((item) => (
              <div key={item.label} className="w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden h-5">
                <div className={`h-5 rounded-full ${item.color} flex items-center justify-end px-3`} style={{ width: `${item.value}%` }}>
                  <span className="text-xs text-white font-medium">{item.label}</span>
                </div>
              </div>
            ))}
          </UICard>

          <UICard title="Striped / Animated">
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden h-4">
              <div className="h-4 rounded-full bg-primary-500 bg-stripes bg-stripes-white/10 animate-pulse" style={{ width: "65%" }} />
            </div>
            <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden h-4">
              <div className="h-4 rounded-full bg-success-500 [background-image:linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]" style={{ width: "80%" }} />
            </div>
          </UICard>

          <UICard title="Circle Progress">
            <div className="flex flex-wrap items-center gap-6">
              <CircleProgress value={65} color="text-primary-500" bg="text-primary-500/20" />
              <CircleProgress value={79} color="text-success-500" bg="text-success-500/20" />
              <CircleProgress value={45} color="text-warning-500" bg="text-warning-500/20" />
              <CircleProgress value={88} color="text-danger-500" bg="text-danger-500/20" />
            </div>
          </UICard>

        </div>
      </div>
    </div>
  );
}
