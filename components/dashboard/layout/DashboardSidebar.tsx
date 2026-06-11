"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const AssanLogo = () => (
  <svg width="16" viewBox="0 0 32 34" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.49072 8.66002C8.09029 5.65678 9.38962 2.0869 12.3929 0.686464C15.3961 -0.71397 18.966 0.585362 20.3664 3.5886L30.5093 25.34C31.9097 28.3432 30.6104 31.9131 27.6071 33.3135C24.6039 34.714 21.034 33.4146 19.6336 30.4114L9.49072 8.66002Z" fill="currentColor" />
    <path d="M1.53571 30.5093C0.135274 27.506 1.4346 23.9361 4.43784 22.5357C7.44108 21.1353 11.011 22.4346 12.4114 25.4379C13.8118 28.4411 12.5125 32.011 9.50926 33.4114C6.50602 34.8118 2.93614 33.5125 1.53571 30.5093Z" fill="currentColor" />
  </svg>
);

type NavLinkProps = {
  href: string;
  icon: string;
  label: React.ReactNode;
  exact?: boolean;
};

function NavLink({ href, icon, label, exact }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);
  return (
    <li className="nav-item">
      <Link href={href} className={`nav-link flex items-center truncate${isActive ? " active" : ""}`}>
        <span className="me-3 sidebar-icon">
          <span className={`icon-[${icon}]`} />
        </span>
        <span className="sidebar-text">{label}</span>
      </Link>
    </li>
  );
}

type CollapseNavProps = {
  id: string;
  icon: string;
  label: string;
  activePaths?: string[];
  children: React.ReactNode;
};

function CollapseNav({ id, icon, label, activePaths = [], children }: CollapseNavProps) {
  const pathname = usePathname();
  const isActive = activePaths.some((p) => pathname.startsWith(p));
  return (
    <li className="nav-item">
      <a
        data-bs-toggle="collapse"
        className={`nav-link flex items-center truncate${isActive ? " active" : ""}`}
        aria-expanded={isActive ? "true" : "false"}
        href={`#${id}`}
      >
        <span className="me-3 sidebar-icon">
          <span className={`icon-[${icon}]`} />
        </span>
        <span className="sidebar-text">{label}</span>
        <span className="icon-[tabler--chevron-up] sidebar-arrow ms-auto" />
      </a>
      <ul id={id} className={`sidebar-dropdown list-unstyled collapse${isActive ? " show" : ""}`}>
        {children}
      </ul>
    </li>
  );
}

type SidebarLinkProps = { href: string; label: string };

function SidebarLink({ href, label }: SidebarLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <li className="sidebar-item">
      <Link href={href} className={`sidebar-link${isActive ? " active" : ""}`}>{label}</Link>
    </li>
  );
}

function SectionTitle({ label }: { label: string }) {
  return (
    <li className="nav-item px-3 flex items-center pt-3 pb-1 sidebar-title truncate">
      <span className="sidebar-text text-sm text-gray-400 font-semibold">{label}</span>
    </li>
  );
}

export default function DashboardSidebar() {
  return (
    <aside
      id="offcanvasSidebarMain"
      className="app-sidebar offcanvas-lg absolute lg:fixed w-64 h-full top-0 bg-white dark:bg-black lg:z-[60] z-[70] -translate-x-full [&.show]:-translate-x-0 lg:translate-x-0 transition-all border-r border-gray-200 dark:border-gray-800"
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex-shrink-0 py-3 px-6 flex items-center">
          <Link href="/dashboard" className="flex items-center">
            <span className="me-3 size-8 flex items-center justify-center text-sm font-semibold text-white mr-2 rounded-full bg-primary-500">
              <AssanLogo />
            </span>
            <h5 className="text-3xl font-semibold">Assan</h5>
          </Link>
        </div>

        {/* Nav */}
        <div className="flex-grow overflow-y-auto sidebar-scroll">
          <nav id="page-navbar">
            <ul className="nav flex-column collapse-group collapse flex space-y-1 px-4 py-4">
              <SectionTitle label="Main" />

              <CollapseNav id="dashboards" icon="tabler--chart-bar" label="Dashboard" activePaths={["/dashboard"]}>
                <SidebarLink href="/dashboard" label="Ecommerce" />
                <SidebarLink href="/dashboard/analytics" label="Analytics" />
                <SidebarLink href="/dashboard/crm" label="CRM" />
              </CollapseNav>

              <NavLink href="/dashboard/widgets" icon="tabler--wand" label={<><span className="sidebar-text">Widgets</span><span className="text-sm px-1 py-0.5 rounded-md bg-success-500 text-white ms-auto">30+</span></>} />

              <SectionTitle label="Apps" />
              <NavLink href="/apps/inbox" icon="tabler--inbox" label={<span className="sidebar-text flex-grow flex justify-between items-center">Inbox <span className="size-2 block rounded-full bg-primary-500" /></span>} />
              <NavLink href="/apps/chat" icon="tabler--message" label="Chat" />
              <NavLink href="/apps/projects" icon="tabler--folders" label="Projects" />
              <NavLink href="/apps/tasks" icon="tabler--subtask" label="Tasks" />
              <NavLink href="/apps/calendar" icon="tabler--calendar-month" label="Calendar" />
              <NavLink href="/tablero" icon="tabler--building-community" label="Tablero Registral" />

              <SectionTitle label="Pages" />
              <CollapseNav id="ui-pages" icon="tabler--file-description" label="Pages" activePaths={["/signin", "/signup"]}>
                <SidebarLink href="/signin" label="Sign In" />
                <SidebarLink href="/signup" label="Sign Up" />
              </CollapseNav>

              <CollapseNav id="ui-account" icon="tabler--user-circle" label="Account" activePaths={["/dashboard/account"]}>
                <SidebarLink href="/dashboard/account/overview" label="Overview" />
                <SidebarLink href="/dashboard/account/billing" label="Billing" />
                <SidebarLink href="/dashboard/account/contacts" label="Contacts" />
                <SidebarLink href="/dashboard/account/permissions" label="Permissions" />
                <SidebarLink href="/dashboard/account/security" label="Security" />
              </CollapseNav>

              <SectionTitle label="Features" />
              <CollapseNav id="ui-components" icon="tabler--components" label="UI Components" activePaths={["/dashboard/ui"]}>
                <SidebarLink href="/dashboard/ui/avatars" label="Avatars" />
                <SidebarLink href="/dashboard/ui/animations-spinners" label="Animations & Spinners" />
                <SidebarLink href="/dashboard/ui/alerts" label="Alerts" />
                <SidebarLink href="/dashboard/ui/badges" label="Badges" />
                <SidebarLink href="/dashboard/ui/buttons" label="Buttons" />
                <SidebarLink href="/dashboard/ui/breadcrumb" label="Breadcrumb" />
                <SidebarLink href="/dashboard/ui/cards" label="Cards" />
                <SidebarLink href="/dashboard/ui/collapse" label="Collapse" />
                <SidebarLink href="/dashboard/ui/dropdown" label="Dropdowns" />
                <SidebarLink href="/dashboard/ui/flatpickr" label="Flatpickr" />
                <SidebarLink href="/dashboard/ui/modals" label="Modal" />
                <SidebarLink href="/dashboard/ui/offcanvas" label="Offcanvas" />
                <SidebarLink href="/dashboard/ui/icons" label="Icons" />
                <SidebarLink href="/dashboard/ui/progress" label="Progress" />
                <SidebarLink href="/dashboard/ui/paginations" label="Paginations" />
                <SidebarLink href="/dashboard/ui/typography" label="Typography" />
                <SidebarLink href="/dashboard/ui/toast" label="Toast" />
                <SidebarLink href="/dashboard/ui/tooltips-popovers" label="Tooltips & Popovers" />
                <SidebarLink href="/dashboard/ui/tom-select" label="Tom Select" />
              </CollapseNav>

              <NavLink href="/dashboard/forms" icon="tabler--edit" label="Forms" />
              <NavLink href="/dashboard/charts" icon="tabler--chart-area" label="Charts" />
              <NavLink href="/dashboard/tables" icon="tabler--table" label="Tables" />

              <CollapseNav id="multi-level" icon="tabler--layers-subtract" label="Multi level">
                <li className="sidebar-item">
                  <a href="#level-2" data-bs-toggle="collapse" aria-expanded="false" className="sidebar-link flex items-center">
                    Level Two <span className="icon-[tabler--chevron-up] sidebar-arrow ms-auto" />
                  </a>
                  <ul id="level-2" className="collapse sidebar-dropdown list-unstyled mb-0">
                    <li className="sidebar-item">
                      <a href="#level-3" data-bs-toggle="collapse" aria-expanded="false" className="sidebar-link flex items-center">
                        Level two item 2 <span className="icon-[tabler--chevron-up] sidebar-arrow ms-auto" />
                      </a>
                      <ul id="level-3" className="collapse sidebar-dropdown list-unstyled mb-0">
                        <li className="sidebar-item"><a href="#!" className="sidebar-link">Level three item 1</a></li>
                      </ul>
                    </li>
                  </ul>
                </li>
              </CollapseNav>

              <hr className="border-gray-200 dark:border-gray-800 mt-4" />
              <SectionTitle label="Documentations" />
              <NavLink href="/dashboard/documentation" icon="tabler--lifebuoy" label="Getting started" />
            </ul>
          </nav>
        </div>

        {/* User dropdown */}
        <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-800">
          <div className="relative user-dropdown">
            <a href="#" data-bs-toggle="dropdown" data-bs-display="static" className="flex flex-nowrap items-center p-1 rounded-md">
              <img src="/dashboard-img/avatars/m1.jpg" className="h-9 w-auto rounded-full mr-3 shrink-0" alt="" />
              <div className="flex-grow leading-tight h-full">
                <h5 className="font-semibold mb-1">John Doe</h5>
                <small className="text-gray-400 block">john@doe.com</small>
              </div>
            </a>
            <div className="absolute left-0 bottom-full w-48 lg:w-56 py-2 mb-2 dropdown-menu translate-y-2 invisible opacity-0 [&.show]:opacity-100 [&.show]:visible [&.show]:-translate-y-0 transition-all duration-300">
              <a href="#!" className="dropdown-item"><span className="icon-[tabler--user-circle] text-lg" /> Profile</a>
              <a href="#!" className="dropdown-item"><span className="icon-[tabler--settings] text-lg" /> Settings</a>
              <a href="#!" className="dropdown-item"><span className="icon-[tabler--credit-card] text-lg" /> Payments</a>
              <Link href="/signin" className="dropdown-item"><span className="icon-[tabler--logout] text-lg" /> Logout</Link>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
