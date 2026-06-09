"use client";

const EMAILS = [
  { id: 1, sender: "John Wick", subject: "Donec ac odio tempor orci. Sit amet luctus venenatis lectus magna fringilla urna porttitor", time: "00:30 AM", attach: true, read: false },
  { id: 2, sender: "Abraham Syed", subject: "Commodo elit at imperdiet dui accumsan sit amet nulla facilisi", time: "15:30 PM", attach: false, read: false },
  { id: 3, sender: "Paypal", subject: "Transaction in your paypal account", time: "20:14 PM", attach: false, read: false },
  { id: 4, sender: "Some Inc", subject: "Ramadhir shared a design file, take a look and let us know", time: "May 20", attach: false, read: true },
  { id: 5, sender: "Bootstrap", subject: "New update 5.3.3 released", time: "May 19", attach: false, read: true },
  { id: 6, sender: "Dalia", subject: "Praesent semper feugiat nibh sed. Malesuada bibendum arcu vitae elementum curabitur vitae nunc", time: "May 19", attach: true, read: true },
  { id: 7, sender: "Tesla", subject: "E-voting is opening now", time: "May 19", attach: false, read: true },
  { id: 8, sender: "Slack", subject: "Ramcharan sent you a private message", time: "May 18", attach: false, read: true },
  { id: 9, sender: "X", subject: "@adamvoges follows you", time: "May 18", attach: false, read: true },
  { id: 10, sender: "Meta", subject: "Privacy policy updated", time: "May 17", attach: false, read: true },
  { id: 11, sender: "Johnathan Trott", subject: "Checkout the new products ui design file", time: "May 16", attach: true, read: true },
  { id: 12, sender: "monday.com", subject: "Amet mauris commodo quis imperdiet massa tincidunt. Sapien pellentesque habitant morbi tristique senectus et netus et", time: "May 15", attach: false, read: true },
];

export default function InboxApp() {
  return (
    <div className="flex-1 overflow-hidden relative flex flex-col">
      <div className="absolute inset-0 flex flex-col lg:flex-row bg-white dark:bg-gray-900">
        {/* Left sidebar */}
        <div
          id="offcanvasInbox"
          className="absolute offcanvas-lg lg:!flex start-0 top-0 h-full overflow-y-auto w-64 bg-white dark:bg-gray-900 z-10 border-e-2 border-gray-100 dark:border-black -translate-x-full transition-all duration-200 lg:-translate-x-0 [&.show]:-translate-x-0"
        >
          <div className="flex w-full flex-col">
            <div className="shrink-0 w-full p-3 px-4 text-center">
              <button type="button" className="btn btn-primary w-full !flex items-center justify-center">
                <span className="icon-[tabler--edit] me-2 text-lg" /> Compose
              </button>
            </div>
            <div className="flex-grow px-4 py-3">
              <nav className="flex flex-col space-y-4 mb-8">
                {[
                  { icon: "icon-[tabler--inbox]", label: "Inbox", badge: "3", active: true },
                  { icon: "icon-[tabler--star-filled]", label: "Starred" },
                  { icon: "icon-[tabler--send]", label: "Sent" },
                  { icon: "icon-[tabler--bug]", label: "Spam" },
                ].map((item) => (
                  <a key={item.label} href="#!" className={`flex items-center transition-all hover:text-primary-500 [&.active]:text-primary-500 ${item.active ? "active" : ""}`}>
                    <span className={`me-3 flex items-center justify-center`}>
                      <span className={`${item.icon} text-lg`} />
                    </span>
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-1 rounded-md bg-primary-500 text-white ml-auto inline-block leading-[1] text-sm">{item.badge}</span>
                    )}
                  </a>
                ))}
              </nav>
              <span className="block mb-4 text-sm text-gray-400">Labels</span>
              <nav className="flex flex-col">
                {[
                  { color: "bg-success-500", label: "Work" },
                  { color: "bg-danger-500", label: "Friends" },
                  { color: "bg-info-500", label: "Family" },
                  { color: "bg-warning-500", label: "Others" },
                ].map((item) => (
                  <a key={item.label} href="#!" className="py-2 flex items-center hover:text-primary-500 transition-all">
                    <span className={`w-2 h-2 mr-3 rounded-full block ${item.color}`} /> {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Email list */}
        <div className="flex flex-col w-full h-full lg:pl-64">
          {/* Toolbar */}
          <div className="shrink-0 px-4 py-3 border-b border-gray-100 dark:border-black flex items-center">
            <div className="flex items-center">
              <div className="form-check mr-3 flex items-center justify-center w-4 h-4">
                <input type="checkbox" className="form-checkbox" />
              </div>
              <button data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Archive" type="button" className="w-8 h-8 border border-gray-200 dark:border-gray-700 border-r-0 rounded-l flex items-center justify-center transition-all hover:bg-gray-100 dark:hover:bg-gray-700">
                <span className="icon-[tabler--archive] text-lg" />
              </button>
              <button data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Report Spam" type="button" className="w-8 h-8 border border-gray-200 dark:border-gray-700 border-r-0 flex items-center justify-center transition-all hover:bg-gray-100 dark:hover:bg-gray-700">
                <span className="icon-[tabler--info-square-rounded] text-lg" />
              </button>
              <button data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Delete" type="button" className="w-8 h-8 border border-gray-200 border-r-0 dark:border-gray-700 flex items-center justify-center transition-all hover:bg-gray-100 dark:hover:bg-gray-700">
                <span className="icon-[tabler--trash] text-lg" />
              </button>
              <div className="relative">
                <a href="#" className="w-8 h-8 border border-gray-200 dark:border-gray-700 flex items-center justify-center transition-all rounded-r hover:bg-gray-100 dark:hover:bg-gray-700" data-bs-toggle="dropdown">
                  <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
                </a>
                <div className="dropdown-menu min-w-32 py-2 hidden [&.show]:block">
                  <a href="#!" className="dropdown-item"><span className="icon-[tabler--mail-opened] text-lg" /> Mark as Read</a>
                  <a href="#!" className="dropdown-item"><span className="icon-[tabler--star-filled] text-lg" /> Add Star</a>
                  <a href="#!" className="dropdown-item"><span className="icon-[tabler--ban] text-lg" /> Mute</a>
                </div>
              </div>
            </div>
            <div className="ml-auto shrink-0 flex items-center">
              <span className="text-sm text-gray-400 leading-[1] mr-3">1-12 of 12</span>
              <button className="flex mr-1 items-center justify-center w-6 h-6 rounded-full transition-all hover:bg-gray-200 dark:hover:bg-gray-700 disabled:pointer-events-none disabled:opacity-30" disabled>
                <span className="icon-[tabler--chevron-left]" />
              </button>
              <button className="flex items-center justify-center w-6 h-6 rounded-full transition-all hover:bg-gray-200 dark:hover:bg-gray-700">
                <span className="icon-[tabler--chevron-right]" />
              </button>
              <button data-bs-toggle="offcanvas" data-bs-target="#offcanvasInbox" className="ml-4 lg:hidden w-6 h-6 flex items-center justify-center">
                <span className="icon-[tabler--layout-sidebar-left-expand] text-lg" />
              </button>
            </div>
          </div>

          {/* Email rows */}
          <div className="flex-grow overflow-y-auto">
            <ol>
              {EMAILS.map((email) => (
                <li key={email.id} className={email.read ? "read" : "unread"}>
                  <a href="#!" className="flex relative px-4 py-3 transition-all hover:z-[1] hover:bg-gray-50 hover:shadow-md dark:hover:bg-gray-800">
                    <div className="shrink-0 flex space-x-2 items-center">
                      <div className="form-check flex items-center justify-center w-4 h-4">
                        <input type="checkbox" className="form-checkbox" />
                      </div>
                      <button type="button" className="text-gray-300 dark:text-gray-600 hover:text-warning-500 transition-all w-4 h-4 flex items-center">
                        <span className="icon-[tabler--star]" />
                      </button>
                    </div>
                    <div className="flex-grow ps-3 flex items-center overflow-hidden">
                      <div className="shrink-0 w-32 pr-3 overflow-hidden">
                        <h6 className="text-inherit truncate leading-tight">{email.sender}</h6>
                      </div>
                      <div className="flex-grow overflow-hidden">
                        <p className="leading-tight truncate text-inherit">{email.subject}</p>
                      </div>
                      {email.attach && <span className="icon-[tabler--paperclip] ms-3 shrink-0" />}
                      <span className="text-sm shrink-0 w-20 text-end">{email.time}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
