import AccountSidebarNav from "@/components/dashboard/ui/AccountSidebarNav";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-black px-4 lg:px-6 xl:px-12 py-4 lg:py-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3">
          <AccountSidebarNav />
        </div>
        <div className="md:col-span-9 flex flex-col gap-6">
          {children}
        </div>
      </div>
    </div>
  );
}
