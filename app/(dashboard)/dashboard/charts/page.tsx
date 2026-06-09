import ChartsPage from "@/components/dashboard/pages/ChartsPage";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Charts" };

export default function ChartsRoutePage() {
  return <ChartsPage />;
}
