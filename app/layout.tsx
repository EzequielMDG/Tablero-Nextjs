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
    <html lang="en">
      <BootstrapLoader />
      <body className="leading-relaxed text-base text-zinc-900 dark:text-white dark:bg-black">
        {children}
      </body>
    </html>
  );
}
