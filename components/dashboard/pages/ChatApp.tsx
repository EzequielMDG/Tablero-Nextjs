"use client";

const CONTACTS = [
  { id: 1, name: "Natasha Vlahovic", avatar: "/dashboard-img/avatars/w1.jpg", status: "bg-success-500", time: "9:30 AM", msg: "No problem, take your time, I will contact you later", active: true },
  { id: 2, name: "Will Smith", avatar: "/dashboard-img/avatars/m2.jpg", status: "bg-success-500", time: "Yesterday", msg: "Hi John, Sent you file, please check", active: false },
  { id: 3, name: "Sharmila Taigor", avatar: "/dashboard-img/avatars/w2.jpg", status: "bg-warning-500", time: "2d", msg: "Okay! Well done, I will contact you later", active: false },
  { id: 4, name: "Adam Milne", avatar: "/dashboard-img/avatars/m3.jpg", status: "bg-gray-400", time: "3d", msg: "Okay! Well done, I will contact you later", active: false },
  { id: 5, name: "Maria", avatar: "/dashboard-img/avatars/w3.jpg", status: "bg-gray-400", time: "1w", msg: "Lorem ipsum is placeholder text commonly used in the graphic, print", active: false },
];

const MSG_ACTIONS = () => (
  <div className="shrink-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible text-lg space-x-2 pl-3 flex items-center">
    <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white">
      <span className="icon-[tabler--mood-smile]" />
    </button>
    <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white">
      <span className="icon-[tabler--message-reply]" />
    </button>
    <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white">
      <span className="icon-[tabler--arrow-forward-up]" />
    </button>
    <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white">
      <span className="icon-[tabler--trash]" />
    </button>
  </div>
);

export default function ChatApp() {
  return (
    <div className="flex-1 overflow-hidden relative px-4 lg:px-6 xl:px-12 flex flex-col">
      <div className="absolute inset-0 flex flex-col lg:flex-row bg-white dark:bg-gray-900">
        {/* Contact sidebar */}
        <div
          id="sidebarChat"
          className="absolute offcanvas-lg -translate-x-full lg:-translate-x-0 [&.show]:translate-x-0 transition-all duration-200 lg:!flex left-0 top-0 h-full overflow-y-auto w-64 bg-white dark:bg-gray-900 z-[70] border-r-2 border-gray-100 dark:border-black"
        >
          <div className="flex w-full flex-col">
            <div className="shrink-0 w-full py-3 px-4">
              <div className="relative">
                <span className="absolute right-0 top-1/2 -translate-y-1/2 mr-2 pointer-events-none">
                  <span className="icon-[tabler--search]" />
                </span>
                <input type="text" placeholder="Search contacts" className="py-3 px-4 pr-9 bg-transparent border-0 focus:outline-0 block w-full" />
              </div>
            </div>
            <div className="flex-grow px-2 overflow-y-auto">
              <ol className="flex flex-col space-y-1">
                {CONTACTS.map((c) => (
                  <li key={c.id}>
                    <a href="#!" className={`flex items-center rounded-md px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 [&.active]:bg-gray-100 dark:[&.active]:bg-gray-700 ${c.active ? "active" : ""}`}>
                      <span className={`shrink-0 mr-3 relative block after:content-[''] after:w-3 after:h-3 after:rounded-full after:${c.status} after:block after:absolute after:bottom-0 after:right-0 after:border-2 after:border-white dark:after:border-gray-900`}>
                        <img src={c.avatar} className="w-10 h-10 rounded-full" alt="" />
                      </span>
                      <div className="flex-grow overflow-hidden">
                        <div className="mb-1 overflow-hidden flex items-center">
                          <h6 className="font-semibold leading-[1] truncate pr-3 flex-grow">{c.name}</h6>
                          <small className="opacity-50 text-sm shrink-0">{c.time}</small>
                        </div>
                        <p className="leading-tight text-sm line-clamp-2">{c.msg}</p>
                      </div>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Chat main area */}
        <div className="flex flex-col w-full h-full lg:pl-64">
          {/* Chat header */}
          <div className="shrink-0 px-4 py-3 border-b border-gray-100 dark:border-black flex items-center">
            <div className="flex items-center">
              <img src="/dashboard-img/avatars/w1.jpg" className="w-10 h-10 rounded-full shrink-0 mr-3" alt="" />
              <div>
                <h6 className="font-semibold leading-[1]">Natasha Vlahovic</h6>
                <small className="text-success-500">Online</small>
              </div>
            </div>
            <div className="ml-auto shrink-0 flex items-center">
              <div className="relative leading-[1]">
                <button data-bs-toggle="dropdown" className="w-8 h-8 flex items-center justify-center hover:bg-primary-500 hover:text-white rounded-full transition-all">
                  <span className="icon-[carbon--overflow-menu-vertical] text-lg" />
                </button>
                <div className="dropdown-menu min-w-40 py-2 hidden [&.show]:block">
                  <a href="#!" className="dropdown-item"><span className="icon-[tabler--trash] text-lg" /> Clear Chat</a>
                  <a href="#!" className="dropdown-item"><span className="icon-[tabler--ban] text-lg" /> Block</a>
                  <a href="#!" className="dropdown-item"><span className="icon-[tabler--alarm-snooze] text-lg" /> Snooze</a>
                </div>
              </div>
              <button data-bs-target="#sidebarChat" data-bs-toggle="offcanvas" className="ml-4 lg:hidden w-8 h-8 flex items-center justify-center hover:bg-primary-500 hover:text-white rounded-full">
                <span className="icon-[tabler--layout-sidebar-left-expand] text-lg" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-grow flex flex-col-reverse overflow-y-auto py-4 px-4">
            <div>
              <div className="flex items-center mb-5">
                <span className="border-t border-gray-200 dark:border-gray-800 flex-grow" />
                <span className="px-4 text-sm text-gray-400">Today</span>
                <span className="border-t border-gray-200 dark:border-gray-800 flex-grow" />
              </div>

              {/* Contact msg */}
              <div className="flex items-center mb-8">
                <img src="/dashboard-img/avatars/w1.jpg" className="w-8 h-8 mt-auto rounded-full shrink-0 mr-2" alt="" />
                <div className="flex-grow flex flex-col space-y-1">
                  <small className="block text-sm text-gray-300 dark:text-gray-600 mb-1">14:10</small>
                  <div className="flex items-center group space-y-1">
                    <p className="inline-block max-w-[75%] shrink-0 bg-gray-100 dark:bg-gray-700 rounded-md px-3 py-2">Hi John</p>
                    <MSG_ACTIONS />
                  </div>
                  <div className="flex items-center group space-y-1">
                    <p className="inline-block text-wrap max-w-[75%] shrink-0 bg-gray-100 dark:bg-gray-700 rounded-md px-3 py-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                    <MSG_ACTIONS />
                  </div>
                </div>
              </div>

              {/* Self msg */}
              <div className="flex justify-end items-center mb-8">
                <div className="flex-grow flex flex-col items-end space-y-1">
                  <small className="block text-sm text-gray-300 dark:text-gray-600 mb-1">14:30</small>
                  <div className="flex items-center group justify-end">
                    <div className="shrink-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible text-lg space-x-2 pr-3 flex items-center">
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--mood-smile]" /></button>
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--message-reply]" /></button>
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--arrow-forward-up]" /></button>
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--trash]" /></button>
                    </div>
                    <p className="inline-flex max-w-[60%] shrink-0 bg-primary-500 text-primary-100 rounded-md px-3 py-2 relative">
                      <span className="block pr-5">Hi there</span>
                      <i className="icon-[tabler--checks] absolute end-2 bottom-2 text-white" />
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact msg */}
              <div className="flex items-center mb-8">
                <img src="/dashboard-img/avatars/w1.jpg" className="w-8 h-8 mt-auto rounded-full shrink-0 mr-2" alt="" />
                <div className="flex-grow flex flex-col space-y-1">
                  <small className="block text-sm text-gray-300 dark:text-gray-600 mb-1">14:30</small>
                  <div className="flex items-center group space-y-1">
                    <p className="inline-block max-w-[75%] shrink-0 bg-gray-100 dark:bg-gray-700 rounded-md px-3 py-2">Am Good, Thank you 😊</p>
                    <MSG_ACTIONS />
                  </div>
                </div>
              </div>

              {/* Self msg */}
              <div className="flex justify-end items-center mb-8">
                <div className="flex-grow flex flex-col items-end space-y-1">
                  <small className="block text-sm text-gray-300 dark:text-gray-600 mb-1">15:10</small>
                  <div className="flex items-center group justify-end">
                    <div className="shrink-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible text-lg space-x-2 pr-3 flex items-center">
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--mood-smile]" /></button>
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--message-reply]" /></button>
                    </div>
                    <p className="inline-flex max-w-[60%] shrink-0 bg-primary-500 text-primary-100 rounded-md px-3 py-2 relative">
                      <span className="block pr-5">Was the work you were given completed?</span>
                      <i className="icon-[tabler--checks] absolute end-2 bottom-2 text-white" />
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact msg with file */}
              <div className="flex items-center mb-8">
                <img src="/dashboard-img/avatars/w1.jpg" className="w-8 h-8 mt-auto rounded-full shrink-0 mr-2" alt="" />
                <div className="flex-grow flex flex-col space-y-1">
                  <small className="block text-sm text-gray-300 dark:text-gray-600 mb-1">15:22</small>
                  <div className="flex items-center group space-y-1">
                    <p className="inline-block max-w-[75%] shrink-0 bg-gray-100 dark:bg-gray-700 rounded-md px-3 py-2">Please check the UI of Ecommerce dashboard</p>
                    <MSG_ACTIONS />
                  </div>
                  <div className="flex items-center group space-y-1">
                    <div className="inline-block max-w-[75%] shrink-0 bg-gray-100 dark:bg-gray-700 rounded-md px-3 py-2">
                      <div className="flex items-center">
                        <img src="/dashboard-img/icons/files/pdf.svg" className="w-8 mr-3 shrink-0" alt="" />
                        <div className="flex-grow overflow-hidden">
                          <p className="mb-1 truncate">Ecommerce Dashboard UI</p>
                          <div className="flex items-center justify-between">
                            <small className="text-gray-400">4KB</small>
                            <a href="#!" className="hover:text-black dark:hover:text-white"><span className="icon-[tabler--download]" /></a>
                          </div>
                        </div>
                      </div>
                    </div>
                    <MSG_ACTIONS />
                  </div>
                </div>
              </div>

              {/* Self msg */}
              <div className="flex justify-end items-center mb-8">
                <div className="flex-grow flex flex-col items-end space-y-1">
                  <small className="block text-sm text-gray-300 dark:text-gray-600 mb-1">15:10</small>
                  <div className="flex items-center group justify-end">
                    <div className="shrink-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible text-lg space-x-2 pr-3 flex items-center">
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--mood-smile]" /></button>
                      <button type="button" className="transition-all text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"><span className="icon-[tabler--message-reply]" /></button>
                    </div>
                    <p className="inline-flex max-w-[60%] shrink-0 bg-primary-500 text-primary-100 rounded-md px-3 py-2 relative">
                      <span className="block pr-5">I am currently out of the office for some work, I will take a look as soon as I get back and let you know</span>
                      <i className="icon-[tabler--checks] absolute end-2 bottom-2 text-white" />
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact final msg */}
              <div className="flex items-center mb-8">
                <img src="/dashboard-img/avatars/w1.jpg" className="w-8 h-8 mt-auto rounded-full shrink-0 mr-2" alt="" />
                <div className="flex-grow flex flex-col space-y-1">
                  <small className="block text-sm text-gray-300 dark:text-gray-600 mb-1">15:32</small>
                  <div className="flex items-center group space-y-1">
                    <p className="inline-block max-w-[75%] shrink-0 bg-gray-100 dark:bg-gray-700 rounded-md px-3 py-2">No problem, take your time, I will contact you later</p>
                    <MSG_ACTIONS />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Input bar */}
          <div className="shrink-0 p-2">
            <form>
              <div className="flex bg-gray-50 rounded-md dark:bg-gray-800 px-4 items-center">
                <div className="shrink-0 flex items-center">
                  <div className="relative leading-[1]">
                    <button data-bs-toggle="dropdown" className="text-gray-400 hover:text-black w-6 h-6 flex items-center justify-center dark:hover:text-white transition-all">
                      <span className="icon-[tabler--library-photo] text-lg" />
                    </button>
                    <div className="dropdown-menu min-w-36 py-2 absolute mb-2 hidden [&.show]:block">
                      <a href="#!" className="dropdown-item"><span className="icon-[tabler--library-photo] text-lg" /> Photos</a>
                      <a href="#!" className="dropdown-item"><span className="icon-[tabler--file]" /> Documents</a>
                      <a href="#!" className="dropdown-item"><span className="icon-[tabler--map-pin]" /> Location</a>
                    </div>
                  </div>
                  <button type="button" className="ml-1 text-gray-400 hover:text-black dark:hover:text-white transition-all w-6 h-6 flex items-center justify-center">
                    <span className="icon-[tabler--mood-smile]" />
                  </button>
                </div>
                <input type="text" className="w-full bg-transparent h-12 px-4 focus:outline-none" placeholder="Type a message..." />
                <button type="button" className="text-gray-400 hover:text-black dark:hover:text-white transition-all">
                  <span className="icon-[tabler--send]" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
