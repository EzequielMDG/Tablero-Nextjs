import type { Metadata } from "next";
import "./globals.css";
import BootstrapLoader from "@/components/BootstrapLoader";

export const metadata: Metadata = {
  title: "Assan",
  description: "TailwindCss 4 + Next.js 16 Template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full">
        <BootstrapLoader />
        {children}
      </body>
    </html>
  );
}
