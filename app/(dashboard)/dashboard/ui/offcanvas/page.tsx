import { Metadata } from "next";

export const metadata: Metadata = { title: "Offcanvas" };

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

export default function OffcanvasPage() {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black text-gray-700 dark:text-gray-300">
      <div className="px-4 lg:px-6 xl:px-12 py-4">
        <h4 className="text-2xl font-semibold">Offcanvas</h4>
      </div>
      <div className="content px-4 lg:px-6 xl:px-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <UICard title="Offcanvas Left">
            <p className="text-sm text-gray-400 mb-3">Slides in from the left side of the screen.</p>
            <button className="btn btn-primary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasLeft">Open Left</button>
          </UICard>

          <UICard title="Offcanvas Right">
            <p className="text-sm text-gray-400 mb-3">Slides in from the right side of the screen.</p>
            <button className="btn btn-success" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight">Open Right</button>
          </UICard>

          <UICard title="Offcanvas Top">
            <p className="text-sm text-gray-400 mb-3">Slides down from the top of the screen.</p>
            <button className="btn btn-info" data-bs-toggle="offcanvas" data-bs-target="#offcanvasTop">Open Top</button>
          </UICard>

          <UICard title="Offcanvas Bottom">
            <p className="text-sm text-gray-400 mb-3">Slides up from the bottom of the screen.</p>
            <button className="btn btn-warning" data-bs-toggle="offcanvas" data-bs-target="#offcanvasBottom">Open Bottom</button>
          </UICard>

        </div>
      </div>

      {/* Left */}
      <div id="offcanvasLeft" className="fixed left-0 top-0 w-72 h-full z-[70] bg-white dark:bg-gray-900 shadow-sm transition-all -translate-x-full [&.show]:translate-x-0 flex flex-col">
        <div className="flex items-center justify-between shrink-0 px-4 py-3 border-b border-gray-200 dark:border-gray-800">
          <h5 className="font-semibold">Offcanvas Left</h5>
          <button data-bs-dismiss="offcanvas" className="text-gray-400 hover:text-inherit"><span className="icon-[tabler--x] text-xl" /></button>
        </div>
        <div className="flex-grow overflow-y-auto px-4 py-3">
          <p className="text-sm text-gray-400">Content for the left offcanvas panel. You can place any content here including navigation links, forms, or other elements.</p>
        </div>
        <div className="shrink-0 py-3 px-4 border-t border-gray-200 dark:border-gray-800 flex gap-2">
          <button data-bs-dismiss="offcanvas" className="btn btn-outline-gray btn-sm">Close</button>
          <button className="btn btn-primary btn-sm">Save changes</button>
        </div>
      </div>

      {/* Right */}
      <div id="offcanvasRight" className="fixed right-0 top-0 w-72 h-full z-[70] bg-white dark:bg-gray-900 shadow-sm transition-all translate-x-full [&.show]:translate-x-0 flex flex-col">
        <div className="flex items-center justify-between shrink-0 px-4 py-3 border-b border-gray-200 dark:border-gray-800">
          <h5 className="font-semibold">Offcanvas Right</h5>
          <button data-bs-dismiss="offcanvas" className="text-gray-400 hover:text-inherit"><span className="icon-[tabler--x] text-xl" /></button>
        </div>
        <div className="flex-grow overflow-y-auto px-4 py-3">
          <p className="text-sm text-gray-400">Content for the right offcanvas panel.</p>
        </div>
        <div className="shrink-0 py-3 px-4 border-t border-gray-200 dark:border-gray-800 flex gap-2">
          <button data-bs-dismiss="offcanvas" className="btn btn-outline-gray btn-sm">Close</button>
          <button className="btn btn-success btn-sm">Save changes</button>
        </div>
      </div>

      {/* Top */}
      <div id="offcanvasTop" className="fixed top-0 left-0 w-full h-56 z-[70] bg-white dark:bg-gray-900 shadow-sm transition-all -translate-y-full [&.show]:translate-y-0 flex flex-col">
        <div className="flex items-center justify-between shrink-0 px-4 py-3 border-b border-gray-200 dark:border-gray-800">
          <h5 className="font-semibold">Offcanvas Top</h5>
          <button data-bs-dismiss="offcanvas" className="text-gray-400 hover:text-inherit"><span className="icon-[tabler--x] text-xl" /></button>
        </div>
        <div className="flex-grow overflow-y-auto px-4 py-3">
          <p className="text-sm text-gray-400">Content for the top offcanvas panel.</p>
        </div>
      </div>

      {/* Bottom */}
      <div id="offcanvasBottom" className="fixed bottom-0 left-0 w-full h-56 z-[70] bg-white dark:bg-gray-900 shadow-sm transition-all translate-y-full [&.show]:translate-y-0 flex flex-col">
        <div className="flex items-center justify-between shrink-0 px-4 py-3 border-b border-gray-200 dark:border-gray-800">
          <h5 className="font-semibold">Offcanvas Bottom</h5>
          <button data-bs-dismiss="offcanvas" className="text-gray-400 hover:text-inherit"><span className="icon-[tabler--x] text-xl" /></button>
        </div>
        <div className="flex-grow overflow-y-auto px-4 py-3">
          <p className="text-sm text-gray-400">Content for the bottom offcanvas panel.</p>
        </div>
      </div>
    </div>
  );
}
