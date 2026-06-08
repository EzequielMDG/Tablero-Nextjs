import DarkMode from "@/components/settings/DarkMode";
import LinkUnderline from "@/components/ui/links/LinkUnderline";
import Image from "next/image";
import Link from "next/link";

export default function FooterDefault() {
  return (
    <footer className="footer-default mt-auto bg-zinc-950 text-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-12">
        <div className="flex flex-wrap -mx-4">
          <div className="w-full lg:w-4/12 me-auto px-4 mb-12">
            <div className="mb-7">
              <Image src="/images/logo/logo-white.svg"
                width={216}
                height={49}
                style={{ width: 'auto', height: '24px' }}
                alt="logo-white" />
            </div>
            <p className="mb-8 text-zinc-300">
              Start creating beautiful, fast, and modern websites with our flexible components dolore magna aliqua.
            </p>
            <DarkMode/>
            <div className="flex flex-col gap-2 mb-7 pt-7">
              <span className="text-xs text-zinc-400">Call us:</span>
              <div>
                <LinkUnderline href="#!">+01 123 456 7890</LinkUnderline>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs text-zinc-400">Mail us:</span>
              <div>
                <LinkUnderline href="#!">info@assan.com</LinkUnderline>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-7/12 xl:w-6/12 ms-auto px-4 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-3">
                <h5 className="font-semibold mb-2 text-zinc-400">Company</h5>
                <Link href="/about"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  About us
                </Link>
                <Link href="#!"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Careers
                </Link>
                <Link href="/services"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Services
                </Link>
                <Link href="/Blog/grid"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  News
                </Link>
                <Link href="/portfolio/3-cols"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Projects
                </Link>
                <Link href="#!"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Contact us
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                <h5 className="font-semibold mb-2 text-zinc-400">Services</h5>
                <Link href="#!"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  AI solutions
                </Link>
                <Link href="/services"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Development
                </Link>
                <Link href="/services"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  UI/UX sesign
                </Link>
                <Link href="/services"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Animations
                </Link>
                <Link href="/services"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Marketing
                </Link>
                <Link href="/services"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Content
                </Link>
              </div>
              <div className="flex flex-col gap-3">
                <h5 className="font-semibold mb-2 text-zinc-400">Social Media</h5>
                <Link href="/about"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  X(Twitter)
                </Link>
                <Link href="#!"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Instagram
                </Link>
                <Link href="/services"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  LinkedIn
                </Link>
                <Link href="/Blog/grid"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Discord
                </Link>
                <Link href="/portfolio/3-cols"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Clutch
                </Link>
                <Link href="#!"
                  className="hover:text-primary hover:underline decoration-dotted decoration-[0.05rem] underline-offset-[0.25rem]">
                  Facebook
                </Link>
              </div>
            </div>
          </div>
        </div>


        <div className="pt-12 border-t border-dashed border-zinc-800 text-center">
          <p className="text-xs opacity-75">&copy; Copyright. {new Date().getFullYear()} Assan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}