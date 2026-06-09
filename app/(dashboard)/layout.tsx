import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./dashboard.css";
import DashboardSidebar from "@/components/dashboard/layout/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/layout/DashboardHeader";
import DashboardBootstrapLoader from "@/components/dashboard/layout/DashboardBootstrapLoader";
import Preloader from "@/components/dashboard/layout/Preloader";

const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: { template: "%s | Assan Admin", default: "Assan Admin" },
  description: "Assan Admin Dashboard",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${publicSans.variable} font-sans h-full`}>
      <DashboardBootstrapLoader />
      <Preloader />
      <DashboardSidebar />
      <main className="h-full flex flex-col lg:ms-64">
        <DashboardHeader />
        {children}
      </main>
    </div>
  );
}
