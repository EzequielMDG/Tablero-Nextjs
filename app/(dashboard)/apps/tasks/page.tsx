import TasksApp from "@/components/dashboard/pages/TasksApp";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return <TasksApp />;
}
