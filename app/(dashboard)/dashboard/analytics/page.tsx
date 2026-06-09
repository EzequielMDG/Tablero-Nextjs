import AnalyticsDashboard from "@/components/dashboard/pages/AnalyticsDashboard";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Analytics Dashboard" };

export default function AnalyticsPage() {
  return <AnalyticsDashboard />;
}
