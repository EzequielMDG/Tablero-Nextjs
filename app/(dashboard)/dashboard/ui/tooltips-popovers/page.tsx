import { Metadata } from "next";

export const metadata: Metadata = { title: "Tooltips & Popovers" };

function UICard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden bg-white dark:bg-gray-900 rounded-lg shadow-card border border-gray-200 dark:border-gray-900">
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <h5 className="text-lg font-semibold">{title}</h5>
      </div>
      <div className="p-4 flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

export default function TooltipsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Tooltips & Popovers</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Tooltip Placements">
            {(["top", "right", "bottom", "left"] as const).map((placement) => (
              <button
                key={placement}
                className="btn btn-gray"
                data-bs-toggle="tooltip"
                data-bs-placement={placement}
                data-bs-title={`Tooltip on ${placement}`}
              >
                {placement.charAt(0).toUpperCase() + placement.slice(1)}
              </button>
            ))}
          </UICard>

          <UICard title="HTML Tooltip">
            <button
              className="btn btn-primary"
              data-bs-toggle="tooltip"
              data-bs-html="true"
              data-bs-title="<em>Tooltip</em> <u>with</u> <b>HTML</b>"
            >
              HTML Tooltip
            </button>
            <button
              className="btn btn-info"
              data-bs-toggle="tooltip"
              data-bs-placement="right"
              data-bs-html="true"
              data-bs-title="<span class='text-warning-300'>⭐ Custom</span> tooltip content"
            >
              Styled Tooltip
            </button>
          </UICard>

          <UICard title="Popover Placements">
            {(["top", "right", "bottom", "left"] as const).map((placement) => (
              <button
                key={placement}
                className="btn btn-gray"
                data-bs-toggle="popover"
                data-bs-placement={placement}
                data-bs-title={`Popover ${placement}`}
                data-bs-content={`This is a popover on the ${placement} side. You can include any content here.`}
              >
                {placement.charAt(0).toUpperCase() + placement.slice(1)}
              </button>
            ))}
          </UICard>

          <UICard title="Tooltip on Other Elements">
            <a href="#!" data-bs-toggle="tooltip" data-bs-title="Link tooltip" className="text-primary-500 hover:underline">
              Hover over this link
            </a>
            <span data-bs-toggle="tooltip" data-bs-title="Span tooltip" className="cursor-help border-b border-dashed border-gray-400">
              Hover over this text
            </span>
            <span className="icon-[tabler--info-circle] text-2xl text-primary-500 cursor-pointer" data-bs-toggle="tooltip" data-bs-title="Icon tooltip" />
          </UICard>

          <UICard title="Tooltip Colors">
            {(["primary", "success", "warning", "danger"] as const).map((c) => (
              <button
                key={c}
                className={`btn btn-${c}`}
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-bs-title={`${c} tooltip`}
              >
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </UICard>

          <UICard title="Popover Trigger Variants">
            <button className="btn btn-gray" data-bs-toggle="popover" data-bs-trigger="hover" data-bs-title="Hover Popover" data-bs-content="This popover appears on hover.">
              Hover
            </button>
            <button className="btn btn-gray" data-bs-toggle="popover" data-bs-trigger="focus" data-bs-title="Focus Popover" data-bs-content="This popover appears on focus.">
              Focus
            </button>
            <button className="btn btn-primary" data-bs-toggle="popover" data-bs-title="Click Popover" data-bs-content="This popover appears on click.">
              Click
            </button>
          </UICard>

        </div>
      </div>
    </div>
  );
}
