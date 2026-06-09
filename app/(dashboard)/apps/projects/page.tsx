import ProjectsApp from "@/components/dashboard/pages/ProjectsApp";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return <ProjectsApp />;
}
