import HeaderDefault from "@/components/layout/headers/header-default";
import FooterDefault from "@/components/layout/footers/footer-default";
import { DM_Sans } from "next/font/google";
import GSAPProvider from "@/components/providers/GSAPProvider"
import BackToTop from "@/components/ui/BackToTop";
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-default",
});
export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${dmSans.variable} font-default min-h-screen`}>
      <HeaderDefault />
      <div className="min-h-screen">
        <GSAPProvider>
          {children}
        </GSAPProvider>
      </div>
      <FooterDefault />
      <BackToTop/>
    </div>
  );
}