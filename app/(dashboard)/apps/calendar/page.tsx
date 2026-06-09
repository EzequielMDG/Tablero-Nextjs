import CalendarApp from "@/components/dashboard/pages/CalendarApp";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Calendar" };

export default function CalendarPage() {
  return <CalendarApp />;
}
