import type { Metadata } from "next";
import EcommerceDashboard from "@/components/dashboard/pages/EcommerceDashboard";

export const metadata: Metadata = { title: "Ecommerce Dashboard" };

export default function DashboardPage() {
  return <EcommerceDashboard />;
}
