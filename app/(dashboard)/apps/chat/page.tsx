import ChatApp from "@/components/dashboard/pages/ChatApp";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Chat" };

export default function ChatPage() {
  return <ChatApp />;
}
