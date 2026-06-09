import ProjectsOverviewApp from "@/components/dashboard/pages/ProjectsOverviewApp";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Project Overview" };

export default function ProjectsOverviewPage() {
  return <ProjectsOverviewApp />;
}
