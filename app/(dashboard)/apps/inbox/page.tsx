import InboxApp from "@/components/dashboard/pages/InboxApp";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Inbox" };

export default function InboxPage() {
  return <InboxApp />;
}
