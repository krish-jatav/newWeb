
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const services = [
  {
    name: "AI & Intelligent Solutions",
    href: "/services/ai-intelligent-solutions",
  },
  {
    name: "Software, Enterprise & SaaS",
    href: "/services/software-enterprise-saas",
  },
  {
    name: "Web & Mobile App Development",
    href: "/services/app-development",
  },
  {
    name: "AR / VR / MR Solutions",
    href: "/services/ar-vr-mr",
  },
  {
    name: "Digital Learning Solutions",
    href: "/services/digital-learning",
  },
];

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Industries", href: "/industries" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [visible, setVisible] = useState(true);

  const lastScrollY = useRef(0);

  // Hide navbar on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show navbar at the top
      if (currentScrollY <= 20) {
        setVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Keep navbar visible while mobile menu is open
      if (mobileOpen) {
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        setVisible(false);
        setServicesOpen(false);
      } else {
        // Scrolling up
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mobileOpen]);

  // Close menus after route changes
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setVisible(true);
  }, [pathname]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 px-4 pt-5 transition-transform duration-300 ease-in-out md:px-8 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between rounded-2xl shadow-2xl bg-[#000000] px-5 py-3  backdrop-blur-2xl backdrop-saturate-150 md:px-7">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center"
        >
          <img
            src="/finalLogo2.png"
            alt="Amayara Studios"
            width={180}
            height={55}
            className="h-10 w-auto object-contain md:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">

          {navigation.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors duration-200 hover:text-[#F16B50] ${
                isActive(item.href)
                  ? "text-[#F16B50]"
                  : "text-white/80"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* Services Dropdown */}
          <div
            className="group relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              onFocus={() => setServicesOpen(true)}
              aria-expanded={servicesOpen}
              className={`flex items-center gap-1.5 py-3 text-sm transition-colors hover:text-[#F16B50] ${
                isActive("/services")
                  ? "text-[#F16B50]"
                  : "text-white/80"
              }`}
            >
              Services

              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </Link>

            {/* Dropdown Menu */}
            <div
              className={`absolute left-1/2 top-full w-[290px] -translate-x-1/2 pt-3 transition-all duration-200 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0b0b0b] p-2 shadow-2xl backdrop-blur-2xl backdrop-saturate-150">

                <Link
                  href="/services"
                  onClick={closeMenus}
                  className="mb-1 flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 hover:text-[#F16B50]"
                >
                  Explore All Services
                  <ArrowUpRight size={16} />
                </Link>

                <div className="my-1 h-px bg-white/10" />

                {services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    onClick={closeMenus}
                    className={`block rounded-lg px-4 py-3 text-sm transition-colors hover:bg-white/10 hover:text-[#F16B50] ${
                      isActive(service.href)
                        ? "text-[#F16B50]"
                        : "text-white/70"
                    }`}
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navigation.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors duration-200 hover:text-[#F16B50] ${
                isActive(item.href)
                  ? "text-[#F16B50]"
                  : "text-white/80"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:border-[#F16B50] hover:bg-[#F16B50] lg:flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Toggle */}
        <button
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setServicesOpen(false);
          }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#F16B50] hover:text-[#F16B50] lg:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Navigation */}
        <div
        className={`absolute left-0 right-0 top-[calc(100%+10px)] max-h-[80vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#202020]/75 p-5 shadow-2xl backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 lg:hidden ${
            mobileOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0"
          }`}
        >

          {navigation.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenus}
              className={`block border-b border-white/10 py-3.5 text-sm transition-colors hover:text-[#F16B50] ${
                isActive(item.href)
                  ? "text-[#F16B50]"
                  : "text-white/80"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile Services */}
          <div className="border-b border-white/10">

            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              className={`flex w-full items-center justify-between py-3.5 text-sm transition-colors hover:text-[#F16B50] ${
                isActive("/services")
                  ? "text-[#F16B50]"
                  : "text-white/80"
              }`}
            >
              Services

              <ChevronDown
                size={17}
                className={`transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-300 ${
                servicesOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="mb-3 ml-3 border-l border-white/10 pl-4">

                  <Link
                    href="/services"
                    onClick={closeMenus}
                    className="block py-2.5 text-sm font-semibold text-[#F16B50]"
                  >
                    All Services
                  </Link>

                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMenus}
                      className={`block py-2.5 text-sm transition-colors hover:text-[#F16B50] ${
                        isActive(service.href)
                          ? "text-[#F16B50]"
                          : "text-white/60"
                      }`}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {navigation.slice(2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenus}
              className={`block border-b border-white/10 py-3.5 text-sm transition-colors hover:text-[#F16B50] ${
                isActive(item.href)
                  ? "text-[#F16B50]"
                  : "text-white/80"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile CTA */}
          <Link
            href="/contact"
            onClick={closeMenus}
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#F16B50] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#dc5b43]"
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </Link>

        </div>
      </nav>
    </header>
  );
}
