"use client";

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

const TOASTS = [
  { id: "toastInfo", color: "bg-info-500", icon: "icon-[tabler--info-circle]", title: "Info", body: "This is an informational toast message." },
  { id: "toastWarning", color: "bg-warning-500", icon: "icon-[tabler--alert-triangle]", title: "Warning", body: "Please review the recent changes carefully." },
  { id: "toastSuccess", color: "bg-success-500", icon: "icon-[tabler--circle-check]", title: "Success", body: "Your action was completed successfully." },
  { id: "toastError", color: "bg-danger-500", icon: "icon-[tabler--x-circle]", title: "Error", body: "Something went wrong. Please try again." },
] as const;

function showToast(id: string) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  const w = (window as any).bootstrap;
  if (w?.Toast) {
    const t = w.Toast.getOrCreateInstance(el);
    t.show();
  } else {
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 3000);
  }
}

export default function ToastPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Toast</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {TOASTS.map((t) => (
            <UICard key={t.id} title={`${t.title} Toast`}>
              {/* Static preview */}
              <div className={`${t.color} rounded-lg text-white mb-3`}>
                <div className="toast-header p-3 flex items-center justify-between border-b border-white/20">
                  <div className="flex items-center gap-2">
                    <span className={`${t.icon} text-lg`} />
                    <strong className="text-sm">{t.title}</strong>
                  </div>
                  <small className="opacity-75 text-xs">Just now</small>
                </div>
                <div className="toast-body p-3 text-sm">{t.body}</div>
              </div>
              <button className="btn btn-sm btn-outline-gray !inline-flex items-center" onClick={() => showToast(`live-${t.id}`)}>
                <span className="icon-[tabler--bell] me-1" /> Show Live Toast
              </button>
            </UICard>
          ))}

        </div>
      </div>

      {/* Live toast instances */}
      <div className="fixed z-[999] right-3 top-3 flex flex-col gap-3">
        {TOASTS.map((t) => (
          <div key={t.id} id={`live-${t.id}`} className={`toast ${t.color} rounded-lg text-white hide fade opacity-0 [&.show]:opacity-100 transition-opacity duration-300`} role="alert">
            <div className="toast-header p-3 flex items-center justify-between border-b border-white/20">
              <div className="flex items-center gap-2">
                <span className={`${t.icon} text-lg`} />
                <strong className="text-sm">{t.title}</strong>
              </div>
              <div className="flex items-center gap-2">
                <small className="opacity-75 text-xs">Just now</small>
                <button data-bs-dismiss="toast" className="opacity-75 hover:opacity-100">
                  <span className="icon-[tabler--x] text-sm" />
                </button>
              </div>
            </div>
            <div className="toast-body p-3 text-sm">{t.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
