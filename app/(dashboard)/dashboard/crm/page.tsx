import CrmDashboard from "@/components/dashboard/pages/CrmDashboard";
import { Metadata } from "next";

export const metadata: Metadata = { title: "CRM Dashboard" };

export default function CrmPage() {
  return <CrmDashboard />;
}
