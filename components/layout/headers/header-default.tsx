"use client"
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState, useRef } from "react"
import { BoundingBoxIcon, CaretDownIcon, HandPointingIcon, MouseScrollIcon, ArrowsInSimpleIcon, CardsIcon, SquareHalfIcon, TabsIcon, ImagesIcon, PhosphorLogoIcon, TagChevronIcon, QuotesIcon, UsersIcon, NumberSquareZeroIcon, PaintBrushHouseholdIcon, UserCheckIcon, StarFourIcon, CursorTextIcon, CurrencyDollarSimpleIcon, CaretRightIcon, FileIcon } from "@phosphor-icons/react"
import { usePathname } from "next/navigation"
import ButtonHoverText from '@/components/ui/buttons/ButtonHoverText';
export default function HeaderDefault() {
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname()
  const [isFixed, setIsFixed] = useState(false)
  const isActive = (path: string) => pathname === path
  const homeRoutes = ["/", "/home/creative", "/home/modern"]
  const isParentActive = (path: string) => {
    if (path === "/") {
      return homeRoutes.includes(pathname)
    }
    return pathname === path || pathname.startsWith(path + "/")
  }

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsFixed(true)
      } else {
        setIsFixed(false)
      }
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const navbar = document.querySelector(".navbar-collapse")
    const toggler = document.querySelector(".navbar-toggler")

    if (navbar?.classList.contains("show")) {
      navbar.classList.remove("show")
      toggler?.setAttribute("aria-expanded", "false")
    }
  }, [pathname])
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    nav.style.pointerEvents = "none";

    const timer = setTimeout(() => {
      nav.style.pointerEvents = "";
    }, 300);

    return () => clearTimeout(timer);
  }, [pathname]);


  return (
    <header ref={navRef} className={`header-transparent sticky-fixed ${isFixed ? "is-fixed" : ""}`}>
      <nav className="navbar navbar-expand-lg fixed top-0 start-0 w-full z-[999] navbar-light">
        <div className="navbar-fixed-bg absolute"></div>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative flex flex-wrap items-center lg:justify-center relative">
          <Link href="/" className="navbar-brand relative block w-24">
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
              className="logo-black"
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
              className="logo-white"
            />
          </Link>
          <div className="flex items-center shrink-0 ms-auto lg:order-last">
            {/*Navbar toggler**/}
            <button className="navbar-toggler order-last lg:hidden ms-3" type="button" data-bs-toggle="collapse"
              data-bs-target="#mainNavbarTheme" aria-controls="mainNavbarTheme" aria-expanded="false"
              aria-label="Toggle navigation">
              <span className="navbar-toggler-icon">
                <i></i>
              </span>
            </button>
            <div className="nav-item lg:ms-3 hidden lg:block">
              <ButtonHoverText
                href="/contact" className="text-white bg-orange-500 hover:bg-orange-600 rounded-full">
                Get started
              </ButtonHoverText>
            </div>
          </div>

          {/**Navbar collapse items */}
          <div className="collapse navbar-collapse w-full lg:w-auto lg:visible lg:ms-auto flex flex-wrap  lg:justify-end lg:items-center !visible lg:!flex lg:basis-auto basis-full  lg:!bg-transparent" id='mainNavbarTheme'>
            <ul className="navbar-nav flex flex-col lg:flex-row bg-white dark:bg-black lg:!bg-transparent w-full p-4 mt-4 lg:mt-0 lg:p-0 relative">
              <li className='nav-item group dropdown relative'>
                <a href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" className={`nav-link dropdown-toggle ${isParentActive("/") ? "active" : ""}`}>
                  Landings <CaretDownIcon className='lg:group-hover:rotate-180 transition-transform origin-center ms-1' size={12} />
                </a>
                {/**Dropdown menu */}
                <div className="dropdown-menu !p-0 lg:w-[32rem]">
                  <div className="overflow-hidden rounded-end">
                    <div className="flex flex-wrap mx-0">
                      <div className="w-full lg:w-6/12 px-3 relative">
                        <div className="py-1 lg:py-3 lg:flex flex-col">
                          <h5 className="text-sm text-zinc-500 dark:text-zinc-400 ps-4 font-normal mb-3">Home Pages</h5>
                          <Link href="/" className={`dropdown-item ${isActive("/") ? "active" : ""}`}>Default</Link>
                          <Link href="/home/creative" className={`dropdown-item ${isActive("/home/creative") ? "active" : ""}`}>Creative</Link>
                        </div>
                      </div>
                      <div className="w-full lg:w-6/12 lg:border-s border-t lg:border-t-0 border-zinc-200 dark:border-zinc-800">
                        <div className="p-4 lg:flex flex-col">
                          <h5 className="text-sm text-zinc-500 dark:text-zinc-400 font-normal flex items-center mb-3">Prebuilt demos </h5>
                          <p className="text-sm text-zinc-400">Coming soon...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className='nav-item group dropdown relative'>
                <a href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" className={`nav-link dropdown-toggle ${isParentActive("/pages") ? "active" : ""}`}>
                  Pages <CaretDownIcon className='lg:group-hover:rotate-180 transition-transform origin-center ms-1' size={12} />
                </a>
                {/**Dropdown menu */}
                <div className="dropdown-menu">
                  <Link href="/pages/about" className={`dropdown-item ${isActive("/pages/about") ? "active" : ""}`}>About us</Link>
                  <Link href="/pages/services" className={`dropdown-item ${isActive("/pages/services") ? "active" : ""}`}>Services</Link>
                  <Link href="/pages/pricing-plans" className={`dropdown-item ${isActive("/pages/pricing-plans") ? "active" : ""}`}>Pricing plans</Link>
                  <div className='dropend'>
                    <a href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" className={`dropdown-item dropdown-toggle ${isParentActive("/pages/portfolio") ? "active" : ""}`}>
                      Auth <CaretRightIcon className='ms-1' size={12} />
                    </a>
                    <div className="dropdown-menu">
                      <Link href="/signin" className="dropdown-item">Sign In</Link>
                      <Link href="/signup" className="dropdown-item">Sign Up</Link>
                      <Link href="/forgot-password" className="dropdown-item">Forgot Password</Link>
                    </div>
                  </div>
                </div>
              </li>
              <li className='nav-item group dropdown relative'>
                <a href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" className={`nav-link dropdown-toggle ${isParentActive("/portfolio") ? "active" : ""}`}>
                  Portfolio <CaretDownIcon className='lg:group-hover:rotate-180 transition-transform origin-center ms-1' size={12} />
                </a>
                {/**Dropdown menu */}
                <div className="dropdown-menu">
                  <Link href="/portfolio/2-cols" className={`dropdown-item ${isActive("/portfolio/2-cols") ? "active" : ""}`}>2 Column</Link>
                  <Link href="/portfolio/3-cols" className={`dropdown-item ${isActive("/portfolio/3-cols") ? "active" : ""}`}>3 Column</Link>
                  <Link href="/portfolio/4-cols" className={`dropdown-item ${isActive("/portfolio/4-cols") ? "active" : ""}`}>4 Column</Link>
                </div>
              </li>
              <li className='nav-item group dropdown relative'>
                <a href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" className={`nav-link dropdown-toggle ${isParentActive("/blog") ? "active" : ""}`}>
                  Blog <CaretDownIcon className='lg:group-hover:rotate-180 transition-transform origin-center ms-1' size={12} />
                </a>
                {/**Dropdown menu */}
                <div className="dropdown-menu">
                  <Link href="/blog/grid" className={`dropdown-item ${isActive("/blog/grid") ? "active" : ""}`}>Blog Grid</Link>
                  <Link href="/blog/list" className={`dropdown-item ${isActive("/blog/list") ? "active" : ""}`}>Blog List</Link>
                </div>
              </li>
              <li className='nav-item group dropdown'>
                <a href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" className={`nav-link dropdown-toggle ${isParentActive("/components") ? "active" : ""}`}>
                  Components <CaretDownIcon className='lg:group-hover:rotate-180 transition-transform origin-center ms-1' size={12} />
                </a>
                {/**Dropdown menu */}
                <div className="dropdown-menu w-full start-0 end-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Link href="/components/animations" className={`dropdown-item ${isActive("/components/animations") ? "active" : ""}`}>
                        <MouseScrollIcon size={20} /> Animations</Link>
                      <Link href="/components/buttons" className={`dropdown-item ${isActive("/components/buttons") ? "active" : ""}`}>
                        <HandPointingIcon size={20} />Buttons</Link>
                      <Link href="/components/badge-labels" className={`dropdown-item ${isActive("/components/badge-labels") ? "active" : ""}`}>
                        <TagChevronIcon size={20} />Badge & Labels</Link>
                      <Link href="/components/collapse" className={`dropdown-item ${isActive("/components/collapse") ? "active" : ""}`}>
                        <ArrowsInSimpleIcon size={20} />Collapse</Link>
                      <Link href="/components/forms" className={`dropdown-item ${isActive("/components/forms") ? "active" : ""}`}>
                        <CursorTextIcon size={20} />Forms</Link>
                      <Link href="/components/modals" className={`dropdown-item ${isActive("/components/modals") ? "active" : ""}`}>
                        <CardsIcon size={20} />Modals</Link>
                      <Link href="/components/offcanvas" className={`dropdown-item ${isActive("/components/offcanvas") ? "active" : ""}`}>
                        <SquareHalfIcon size={20} />Offcanvas</Link>
                      <Link href="/components/tabbed-content" className={`dropdown-item ${isActive("/components/tabbed-content") ? "active" : ""}`}>
                        <TabsIcon size={20} />Tabbed Content</Link>
                    </div>
                    <div>
                      <Link href="/components/clients" className={`dropdown-item ${isActive("/components/clients") ? "active" : ""}`}>
                        <UsersIcon size={20} /> Clients
                      </Link>
                      <Link href="/components/call-to-action" className={`dropdown-item ${isActive("/components/call-to-action") ? "active" : ""}`}>
                        <BoundingBoxIcon size={20} /> Call to Action
                      </Link>
                      <Link href="/components/hero-templates" className={`dropdown-item ${isActive("/components/hero-templates") ? "active" : ""}`}>
                        <PaintBrushHouseholdIcon size={20} /> Hero Templates
                      </Link>
                      <Link href="/components/feature-image" className={`dropdown-item ${isActive("/components/feature-image") ? "active" : ""}`}>
                        <ImagesIcon size={20} /> Image Features
                      </Link>
                      <Link href="/components/feature-icon" className={`dropdown-item ${isActive("/components/feature-icon") ? "active" : ""}`}>
                        <PhosphorLogoIcon size={20} /> Icon Features
                      </Link>
                      <Link href="/components/pricing" className={`dropdown-item ${isActive("/components/pricing") ? "active" : ""}`}>
                        <CurrencyDollarSimpleIcon size={20} /> Pricing
                      </Link>
                      <Link href="/components/page-headers" className={`dropdown-item ${isActive("/components/page-headers") ? "active" : ""}`}>
                        <FileIcon size={20} /> Page headers
                      </Link>
                      <Link href="/components/stats" className={`dropdown-item ${isActive("/components/stats") ? "active" : ""}`}>
                        <NumberSquareZeroIcon size={20} /> Stats
                      </Link>
                      <Link href="/components/testimonials" className={`dropdown-item ${isActive("/components/testimonials") ? "active" : ""}`}>
                        <QuotesIcon size={20} /> Testimonials
                      </Link>
                      <Link href="/components/team" className={`dropdown-item ${isActive("/components/team") ? "active" : ""}`}>
                        <UserCheckIcon size={20} /> Team
                      </Link>
                      <Link href="/components/others" className={`dropdown-item ${isActive("/components/others") ? "active" : ""}`}>
                        <StarFourIcon size={20} /> Others
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
              <li className='nav-item group dropdown relative'>
                <Link href="/contact" className={`nav-link ${isParentActive("/contact") ? "active" : ""}`}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}