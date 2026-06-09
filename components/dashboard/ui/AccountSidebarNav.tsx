"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/dashboard/account/overview", icon: "icon-[carbon--user-settings]", label: "Overview" },
  { href: "/dashboard/account/billing", icon: "icon-[carbon--money]", label: "Billing" },
  { href: "/dashboard/account/contacts", icon: "icon-[carbon--user-multiple]", label: "Contacts" },
  { href: "/dashboard/account/permissions", icon: "icon-[carbon--notification-new]", label: "Permissions" },
  { href: "/dashboard/account/security", icon: "icon-[carbon--rule-locked]", label: "Security" },
];

export default function AccountSidebarNav() {
  const pathname = usePathname();
  return (
    <nav className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-900 shadow-card overflow-hidden">
      <ul className="flex flex-col">
        {NAV.map((item, i) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className={i < NAV.length - 1 ? "border-b border-gray-100 dark:border-gray-800" : ""}>
              <Link
                href={item.href}
                className={`flex items-center px-4 py-3 transition-all hover:text-primary-500 ${active ? "text-primary-500 bg-primary-50 dark:bg-primary-900/10" : ""}`}
              >
                <span className={`${item.icon} text-xl me-3`} />
                <span className="font-medium">{item.label}</span>
                {active && <span className="icon-[tabler--chevron-right] ms-auto" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
