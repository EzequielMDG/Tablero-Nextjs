import { Metadata } from "next";

export const metadata: Metadata = { title: "Badges" };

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

const COLORS = ["primary", "success", "warning", "danger", "info", "gray"] as const;
const LABELS = ["Primary", "Success", "Warning", "Danger", "Info", "Neutral"];

export default function BadgesPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Badges</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Outline Badges">
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c, i) => (
                <span key={c} className={`border rounded-full text-sm inline-block px-3 py-1 leading-[1] border-${c}-500/30 bg-${c}-500/10 text-${c}-700 dark:text-${c}-400 font-semibold`}>
                  {LABELS[i]}
                </span>
              ))}
            </div>
          </UICard>

          <UICard title="Fill Badges">
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c, i) => (
                <span key={c} className={`rounded-full text-sm inline-block px-3 py-1 leading-[1] bg-${c}-500 text-white font-semibold`}>
                  {LABELS[i]}
                </span>
              ))}
            </div>
          </UICard>

          <UICard title="Soft Badges">
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c, i) => (
                <span key={c} className={`rounded-md text-sm inline-block px-3 py-1 leading-[1] bg-${c}-500/10 text-${c}-600 dark:text-${c}-400 font-semibold`}>
                  {LABELS[i]}
                </span>
              ))}
            </div>
          </UICard>

          <UICard title="Dot Badges">
            <div className="flex flex-wrap gap-3">
              {COLORS.map((c, i) => (
                <span key={c} className={`inline-flex items-center gap-1.5 rounded-full text-sm px-3 py-1 bg-${c}-500/10 text-${c}-700 dark:text-${c}-400 font-semibold`}>
                  <span className={`w-1.5 h-1.5 rounded-full bg-${c}-500`} />
                  {LABELS[i]}
                </span>
              ))}
            </div>
          </UICard>

          <UICard title="Badge in Button">
            <div className="flex flex-wrap gap-3">
              {(["primary", "success", "danger"] as const).map((c) => (
                <button key={c} className={`btn btn-${c} !inline-flex items-center`}>
                  Messages
                  <span className={`ml-2 rounded-full text-sm inline-flex items-center justify-center w-6 h-6 bg-white/20 text-white font-semibold`}>4</span>
                </button>
              ))}
            </div>
          </UICard>

          <UICard title="Badge Position">
            <div className="flex flex-wrap gap-8 items-center">
              {(["success", "danger", "warning"] as const).map((c) => (
                <div key={c} className="relative inline-block">
                  <button className="btn btn-outline-gray">Button</button>
                  <span className={`absolute -right-3 -top-3 rounded-full text-xs inline-flex items-center justify-center w-6 h-6 bg-${c}-500 text-white font-semibold`}>9</span>
                </div>
              ))}
            </div>
          </UICard>

          <UICard title="Badge with Heading">
            <div className="space-y-3">
              {[["text-xl", "h1"], ["text-lg", "h2"], ["text-base", "h3"], ["text-sm", "h4"]].map(([sz, tag]) => (
                <div key={tag} className={`flex items-center gap-2 ${sz} font-semibold`}>
                  {tag} Example
                  <span className="rounded-md text-sm inline-flex items-center justify-center px-2 py-0.5 bg-primary-500 text-white font-semibold">New</span>
                </div>
              ))}
            </div>
          </UICard>

        </div>
      </div>
    </div>
  );
}
