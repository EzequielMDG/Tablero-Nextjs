import { Metadata } from "next";

export const metadata: Metadata = { title: "Icons" };

const TABLER_ICONS = [
  "tabler--home", "tabler--bell", "tabler--settings", "tabler--user",
  "tabler--mail", "tabler--heart", "tabler--star", "tabler--search",
  "tabler--download", "tabler--upload", "tabler--trash", "tabler--edit",
  "tabler--eye", "tabler--lock", "tabler--unlock", "tabler--calendar",
  "tabler--chart-bar", "tabler--chart-line", "tabler--chart-pie", "tabler--activity",
  "tabler--inbox", "tabler--send", "tabler--message", "tabler--message-circle",
  "tabler--phone", "tabler--video", "tabler--camera", "tabler--photo",
  "tabler--file", "tabler--folder", "tabler--folders", "tabler--file-description",
  "tabler--check", "tabler--x", "tabler--plus", "tabler--minus",
  "tabler--arrow-up", "tabler--arrow-down", "tabler--arrow-left", "tabler--arrow-right",
  "tabler--chevron-up", "tabler--chevron-down", "tabler--chevron-left", "tabler--chevron-right",
  "tabler--dots", "tabler--dots-vertical", "tabler--grip-vertical", "tabler--menu-2",
  "tabler--clock", "tabler--map-pin", "tabler--globe", "tabler--world",
  "tabler--flag", "tabler--tag", "tabler--tags", "tabler--bookmark",
  "tabler--share", "tabler--copy", "tabler--clipboard", "tabler--link",
  "tabler--external-link", "tabler--refresh", "tabler--reload", "tabler--rotate",
  "tabler--brand-github", "tabler--brand-twitter", "tabler--brand-facebook", "tabler--brand-instagram",
  "tabler--brand-linkedin", "tabler--brand-youtube", "tabler--brand-slack", "tabler--brand-discord",
  "tabler--alert-circle", "tabler--alert-triangle", "tabler--info-circle", "tabler--circle-check",
  "tabler--currency-dollar", "tabler--credit-card", "tabler--wallet", "tabler--receipt",
  "tabler--package", "tabler--truck", "tabler--shopping-cart", "tabler--store",
];

const CARBON_ICONS = [
  "carbon--user", "carbon--email", "carbon--phone", "carbon--locked",
  "carbon--sun", "carbon--moon", "carbon--notification-new", "carbon--money",
  "carbon--overflow-menu-vertical", "carbon--chart-bar", "carbon--search", "carbon--settings",
  "carbon--user-multiple", "carbon--user-follow", "carbon--user-settings", "carbon--rule-locked",
];

export default function IconsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Icons</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6 flex flex-col gap-6">

        {/* Tabler Icons */}
        <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <h5 className="text-lg font-semibold">Tabler Icons <span className="text-sm font-normal text-gray-400 ml-2">Usage: <code className="text-primary-500">icon-[tabler--name]</code></span></h5>
          </div>
          <div className="p-4">
            <div className="flex flex-wrap gap-4">
              {TABLER_ICONS.map((icon) => (
                <div key={icon} className="flex flex-col items-center gap-1 group cursor-pointer" title={icon}>
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg border border-gray-100 dark:border-gray-800 hover:border-primary-500 hover:text-primary-500 transition-all">
                    <span className={`icon-[${icon}] text-xl`} />
                  </div>
                  <span className="text-[10px] text-gray-400 text-center max-w-[48px] truncate hidden group-hover:block">{icon.split("--")[1]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carbon Icons */}
        <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <h5 className="text-lg font-semibold">Carbon Icons <span className="text-sm font-normal text-gray-400 ml-2">Usage: <code className="text-primary-500">icon-[carbon--name]</code></span></h5>
          </div>
          <div className="p-4">
            <div className="flex flex-wrap gap-4">
              {CARBON_ICONS.map((icon) => (
                <div key={icon} className="flex flex-col items-center gap-1 group cursor-pointer" title={icon}>
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg border border-gray-100 dark:border-gray-800 hover:border-primary-500 hover:text-primary-500 transition-all">
                    <span className={`icon-[${icon}] text-xl`} />
                  </div>
                  <span className="text-[10px] text-gray-400 text-center max-w-[48px] truncate hidden group-hover:block">{icon.split("--")[1]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sizes */}
        <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <h5 className="text-lg font-semibold">Sizes</h5>
          </div>
          <div className="p-4 flex flex-wrap items-end gap-6">
            {["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl"].map((sz) => (
              <div key={sz} className="flex flex-col items-center gap-1">
                <span className={`icon-[tabler--star] ${sz}`} />
                <span className="text-xs text-gray-400">{sz}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <h5 className="text-lg font-semibold">Colors</h5>
          </div>
          <div className="p-4 flex flex-wrap gap-4">
            {(["primary", "success", "warning", "danger", "info", "gray"] as const).map((c) => (
              <div key={c} className="flex flex-col items-center gap-1">
                <span className={`icon-[tabler--circle-filled] text-2xl text-${c}-500`} />
                <span className="text-xs text-gray-400">{c}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
