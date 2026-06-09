import { Metadata } from "next";

export const metadata: Metadata = { title: "Modals" };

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

function ModalTemplate({ id, centered, scrollable, size, title }: {
  id: string; centered?: boolean; scrollable?: boolean; size?: string; title: string;
}) {
  return (
    <div id={id} className="modal fade z-[70] fixed left-0 top-0 w-full h-full hidden [&.show]:block overflow-y-auto overflow-x-hidden" tabIndex={-1} aria-hidden="true">
      <div className={`modal-dialog pointer-events-none relative mx-auto my-8 px-4 ${size || "max-w-lg"} ${centered ? "flex items-center min-h-[calc(100%-4rem)]" : ""}`}>
        <div className={`modal-content pointer-events-auto bg-white dark:bg-gray-900 rounded-md relative w-full ${scrollable ? "flex flex-col max-h-[90vh]" : ""}`}>
          <div className="modal-header flex items-center justify-between border-b border-gray-200 dark:border-gray-800 p-4">
            <h5 className="font-semibold">{title}</h5>
            <button data-bs-dismiss="modal" className="text-gray-400 hover:text-inherit flex items-center">
              <span className="icon-[tabler--x] text-xl" />
            </button>
          </div>
          <div className={`modal-body p-4 ${scrollable ? "overflow-y-auto flex-1" : ""}`}>
            <p className="text-gray-400 text-sm">
              Modal body text goes here. Woohoo, you&apos;re reading this text in a modal! Lorem ipsum dolor sit amet consectetur adipisicing elit.
              {scrollable && " This is a scrollable modal. ".repeat(10)}
            </p>
          </div>
          <div className="modal-footer flex items-center justify-end gap-2 border-t border-gray-200 dark:border-gray-800 p-4">
            <button data-bs-dismiss="modal" className="btn btn-outline-gray btn-sm">Close</button>
            <button className="btn btn-primary btn-sm">Save changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ModalsPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Modals</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Default Modal">
            <p className="text-sm text-gray-400 mb-3">Basic modal with header, body, and footer.</p>
            <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#modalDefault">Launch modal</button>
          </UICard>

          <UICard title="Static Backdrop">
            <p className="text-sm text-gray-400 mb-3">Click outside won&apos;t close this modal.</p>
            <button className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#modalStatic">Launch modal</button>
          </UICard>

          <UICard title="Centered Modal">
            <p className="text-sm text-gray-400 mb-3">Modal vertically centered in viewport.</p>
            <button className="btn btn-info" data-bs-toggle="modal" data-bs-target="#modalCentered">Launch modal</button>
          </UICard>

          <UICard title="Scrollable Modal">
            <p className="text-sm text-gray-400 mb-3">Modal with overflow scrollable body.</p>
            <button className="btn btn-warning" data-bs-toggle="modal" data-bs-target="#modalScroll">Launch modal</button>
          </UICard>

          <UICard title="Size Variants">
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-outline-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modalSm">Small</button>
              <button className="btn btn-outline-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modalDefault">Default</button>
              <button className="btn btn-outline-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modalLg">Large</button>
              <button className="btn btn-outline-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modalXl">X-Large</button>
            </div>
          </UICard>

        </div>
      </div>

      {/* Modal instances */}
      <ModalTemplate id="modalDefault" title="Default Modal" />
      <div id="modalStatic" className="modal fade z-[70] fixed left-0 top-0 w-full h-full hidden [&.show]:block overflow-y-auto overflow-x-hidden" tabIndex={-1} data-bs-backdrop="static" data-bs-keyboard="false">
        <div className="modal-dialog pointer-events-none relative mx-auto my-8 px-4 max-w-lg">
          <div className="modal-content pointer-events-auto bg-white dark:bg-gray-900 rounded-md relative w-full">
            <div className="modal-header flex items-center justify-between border-b border-gray-200 dark:border-gray-800 p-4">
              <h5 className="font-semibold">Static Backdrop</h5>
              <button data-bs-dismiss="modal" className="text-gray-400 hover:text-inherit"><span className="icon-[tabler--x] text-xl" /></button>
            </div>
            <div className="modal-body p-4"><p className="text-gray-400 text-sm">I will not close if you click outside of me. Don&apos;t even try to press escape key.</p></div>
            <div className="modal-footer flex justify-end gap-2 border-t border-gray-200 dark:border-gray-800 p-4">
              <button data-bs-dismiss="modal" className="btn btn-outline-gray btn-sm">Close</button>
              <button className="btn btn-primary btn-sm">Understood</button>
            </div>
          </div>
        </div>
      </div>
      <ModalTemplate id="modalCentered" title="Centered Modal" centered />
      <ModalTemplate id="modalScroll" title="Scrollable Modal" scrollable />
      <ModalTemplate id="modalSm" title="Small Modal" size="max-w-sm" />
      <ModalTemplate id="modalLg" title="Large Modal" size="max-w-2xl" />
      <ModalTemplate id="modalXl" title="X-Large Modal" size="max-w-4xl" />
    </div>
  );
}
