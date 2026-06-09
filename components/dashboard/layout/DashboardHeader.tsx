"use client";
import Link from "next/link";

const AssanLogoSmall = () => (
  <svg width="16" viewBox="0 0 32 34" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.49072 8.66002C8.09029 5.65678 9.38962 2.0869 12.3929 0.686464C15.3961 -0.71397 18.966 0.585362 20.3664 3.5886L30.5093 25.34C31.9097 28.3432 30.6104 31.9131 27.6071 33.3135C24.6039 34.714 21.034 33.4146 19.6336 30.4114L9.49072 8.66002Z" fill="currentColor" />
    <path d="M1.53571 30.5093C0.135274 27.506 1.4346 23.9361 4.43784 22.5357C7.44108 21.1353 11.011 22.4346 12.4114 25.4379C13.8118 28.4411 12.5125 32.011 9.50926 33.4114C6.50602 34.8118 2.93614 33.5125 1.53571 30.5093Z" fill="currentColor" />
  </svg>
);

export default function DashboardHeader() {
  return (
    <>
      <header className="bg-white/80 dark:bg-black/75 backdrop-blur py-3 z-[55] sticky top-0 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center px-4 lg:px-6 xl:px-12 h-full">
          {/* Left */}
          <div className="shrink-0 flex items-center">
            {/* Mobile sidebar toggle */}
            <button
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasSidebarMain"
              className="lg:hidden mr-2 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:bg-primary-500 hover:text-white"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <Link href="/dashboard" className="flex items-center lg:hidden">
              <span className="w-8 h-8 flex items-center justify-center text-sm font-semibold me-2 rounded-full bg-white text-primary-500">
                <AssanLogoSmall />
              </span>
            </Link>

            {/* Search trigger */}
            <button
              data-bs-toggle="modal"
              tabIndex={-1}
              data-bs-target="#modalSearch"
              className="w-8 h-8 rounded-full transition-all hover:bg-primary-500 hover:text-white flex items-center justify-center"
            >
              <span className="icon-[tabler--search] text-lg" />
            </button>
          </div>

          {/* Right */}
          <div className="flex items-center ml-auto">
            {/* Notifications */}
            <div className="sm:relative mr-2">
              <button
                data-bs-toggle="dropdown"
                data-bs-display="static"
                data-bs-auto-close="outside"
                type="button"
                className="w-8 h-8 hover:bg-primary-500 hover:text-white relative rounded-full transition-all duration-200 flex items-center justify-center"
              >
                <span className="icon-[tabler--bell] text-xl" />
                <span className="absolute top-0 right-0 block mr-px mt-px">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
                  </span>
                </span>
              </button>

              <div className="dropdown-menu absolute top-full right-0 w-[calc(100%-1rem)] mr-[.5rem] sm:w-96 overflow-hidden rounded-md -translate-y-1 opacity-0 invisible [&.show]:opacity-100 [&.show]:visible [&.show]:-translate-y-0 transition-all duration-300 sm:mt-3">
                <div className="px-4 py-3 flex items-center justify-between">
                  <h5 className="text-lg font-semibold">Notifications</h5>
                  <a href="#!" className="shrink-0 size-6 transition-all rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600">
                    <span className="icon-[tabler--settings]" />
                  </a>
                </div>
                <div className="mb-0 h-72 overflow-y-auto">
                  <NotificationItem
                    avatar="/dashboard-img/avatars/w1.jpg"
                    name="Nikita Miller"
                    time="Just now"
                    message={<>Sent you a message <span className="block font-semibold">&quot;are you there?&quot;</span></>}
                    unread
                    online
                  />
                  <NotificationItem
                    avatar="/dashboard-img/avatars/m1.jpg"
                    name="Angel D Maria"
                    time="2h"
                    message={<>Assigned you a new task <strong>#UI-3928</strong></>}
                    unread
                    online
                  />
                  <NotificationItem
                    icon={<span className="icon-[tabler--shield-check] text-lg" />}
                    iconBg="bg-success-500"
                    name="Password updated"
                    time="2h"
                    message="Your account password updated successfully"
                  />
                  <NotificationItem
                    icon={<span className="icon-[tabler--filter-dollar] text-lg" />}
                    iconBg="bg-info-500"
                    name="Budget Increased"
                    time="1d"
                    message={<>Project <strong>project-admin-392</strong> budget increased by $3849</>}
                  />
                </div>
                <div className="px-4 py-3 flex items-center border-t border-gray-200 dark:border-gray-800">
                  <div className="flex-grow text-center">
                    <a href="#!" className="text-primary-500 border-b border-dashed hover:text-current">View All Notifications</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Dark mode toggle */}
            <button
              data-bs-toggle="tooltip"
              data-bs-title="toggle theme"
              data-bs-placement="left"
              className="toggle-mode w-8 h-8 rounded-full transition-all hover:bg-primary-500 hover:text-white flex items-center justify-center"
              type="button"
            >
              <span className="dark:flex items-center justify-center hidden">
                <span className="icon-[carbon--sun] text-xl" />
              </span>
              <span className="flex items-center justify-center dark:hidden">
                <span className="icon-[carbon--moon] text-xl" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Search modal */}
      <div
        id="modalSearch"
        tabIndex={-1}
        aria-labelledby="modalSearchLabel"
        aria-hidden="true"
        className="modal fade z-[70] fixed left-0 top-0 w-full h-full hidden [&.show]:block overflow-y-auto overflow-x-hidden"
      >
        <div className="modal-dialog w-full md:w-3/5 xl:w-2/5 mx-auto my-4 px-4">
          <div className="modal-content overflow-hidden bg-white dark:bg-gray-900 rounded-md">
            <div className="flex items-center relative">
              <span className="absolute left-0 top-1/2 -translate-y-1/2 ml-4 opacity-50 flex items-center">
                <span className="icon-[tabler--search]" />
              </span>
              <input autoFocus className="focus:outline-0 bg-transparent w-full py-4 px-10" type="text" placeholder="Search Here..." />
              <button type="button" className="absolute h-full right-0 top-0 w-9 flex items-center justify-start text-sm text-gray-400 hover:text-primary-500" data-bs-dismiss="modal">
                Esc
              </button>
            </div>
            <div className="flex flex-col border-t border-gray-200 dark:border-gray-900">
              <span className="block px-4 py-2 text-gray-400">Recent Searches</span>
              {["Dashboard", "Profile", "Tasks", "Settings"].map((item) => (
                <a key={item} href="#!" className="transition-all flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800">
                  <span className="icon-[tabler--arrow-up-right] text-lg me-2" /> {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

type NotificationItemProps = {
  avatar?: string;
  icon?: React.ReactNode;
  iconBg?: string;
  name: string;
  time: string;
  message: React.ReactNode;
  unread?: boolean;
  online?: boolean;
};

function NotificationItem({ avatar, icon, iconBg, name, time, message, unread, online }: NotificationItemProps) {
  return (
    <a href="#" className={`flex !font-normal items-center px-4 py-3 transition-all hover:bg-gray-100 dark:hover:bg-white/3 ${unread ? "unread" : "read"}`}>
      <div className="block mr-4 shrink-0">
        {avatar ? (
          <span className={`shrink-0 relative block ${online ? "after:content-[''] after:w-3 after:h-3 after:rounded-full after:bg-success-500 after:block after:absolute after:bottom-0 after:right-0 after:border-2 after:border-white dark:after:border-gray-900" : ""}`}>
            <img src={avatar} className="w-10 h-10 rounded-full" alt="" />
          </span>
        ) : (
          <span className={`flex items-center justify-center w-10 h-10 rounded-full ${iconBg} text-white`}>
            {icon}
          </span>
        )}
      </div>
      <div className="flex-grow">
        <div className="flex items-center mb-0.5">
          <h6 className="font-semibold truncate pr-3 text-inherit">{name}</h6>
          <small className="text-sm opacity-60 block shrink-0">{time}</small>
          {unread && <span className="w-2 h-2 block rounded-full bg-primary-500 ml-auto" />}
        </div>
        <p>{message}</p>
      </div>
    </a>
  );
}
