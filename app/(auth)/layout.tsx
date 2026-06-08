import { DM_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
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
    <div className={`${dmSans.variable} font-default min-h-screen flex flex-col items-center justify-center`}>
      <div className="text-start flex flex-col w-full max-w-md px-4 lg:px-8 py-6">
        <Link href="/" className="navbar-brand relative block mb-7">
            {/* Light Mode Logo */}
            <Image
              src="/images/logo/logo.svg"
              alt="Logo"
              width={216}
              height={49}
              style={{ width: 'auto', height: '24px' }}
              unoptimized
              priority
              loading="eager"
              className="dark:hidden"
            />
            {/* Dark Mode Logo */}
            <Image
              src="/images/logo/logo-white.svg"
              alt="Logo"
              width={216}
              height={49}
              style={{ width: 'auto', height: '24px' }}
              unoptimized
              priority
              loading="eager"
              className="hidden dark:block"
            />
          </Link>
      
      <div className="w-full">
        {children}
      </div>
      </div>
    </div>
  );
}