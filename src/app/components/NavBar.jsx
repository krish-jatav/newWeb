
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Sparkles,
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
  const [scrolled, setScrolled] = useState(false);

  const lastScrollY = useRef(0);
  const menuRef = useRef(null);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  // Navbar scroll behaviour
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 20);

      if (mobileOpen) {
        setVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY <= 20) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current + 5) {
        setVisible(false);
        setServicesOpen(false);
      } else if (currentScrollY < lastScrollY.current - 5) {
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

  // Close menu after route change
  useEffect(() => {
    closeMenus();
    setVisible(true);
    lastScrollY.current = window.scrollY;
  }, [pathname]);

  // Close mobile menu on outside click and Escape
  useEffect(() => {
    if (!mobileOpen) return;

    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        closeMenus();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  // Prevent background scrolling on mobile menu
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const navClass = (href) =>
    `group relative flex items-center py-3 text-sm font-medium transition-colors duration-300 ${
      isActive(href)
        ? "text-[#F16B50]"
        : "text-white/75 hover:text-white"
    }`;

  return (
    <header
      ref={menuRef}
      className={`fixed inset-x-0 top-0 z-[9999] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible || mobileOpen
          ? "translate-y-0"
          : "-translate-y-full"
      }`}
    >
      <nav
        className={`relative mx-auto flex  items-center justify-between px-5 transition-all duration-300 py-4 sm:px-8 lg:px-12 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#000000] py-3 shadow-xl shadow-black/20 backdrop-blur-2xl"
            : "bg-[#000000]  py-4 sm:py-5"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          aria-label="Amayara Studios Home"
          className="relative z-20 flex shrink-0 items-center"
        >
          <img
            src="/finalLogo2.png"
            alt="Amayara Studios"
            width={180}
            height={55}
            className="h-9 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:flex 2xl:gap-8">

          {navigation.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={navClass(item.href)}
            >
              {item.name}
              <span
                className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#F16B50] transition-all duration-300 ${
                  isActive(item.href)
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="flex items-center gap-1">
              <Link
                href="/services"
                className={navClass("/services")}
              >
                Services
                <span
                  className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#F16B50] ${
                    isActive("/services") || servicesOpen
                      ? "w-full"
                      : "w-0"
                  }`}
                />
              </Link>

              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-label="Toggle services dropdown"
                aria-expanded={servicesOpen}
                className="flex h-8 w-7 items-center justify-center text-white/60 transition-colors hover:text-[#F16B50]"
              >
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Dropdown */}
            <div
              className={`absolute left-1/2 top-full w-[330px] -translate-x-1/2 pt-4 transition-all duration-300 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515] p-3 shadow-2xl shadow-black/40">

                <Link
                  href="/services"
                  onClick={closeMenus}
                  className="mb-2 flex items-center justify-between rounded-xl bg-[#F16B50]/10 px-4 py-4 text-sm font-semibold text-[#F16B50] transition-colors hover:bg-[#F16B50]/20"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} />
                    Explore All Services
                  </span>
                  <ArrowUpRight size={17} />
                </Link>

                <div className="h-px bg-white/10" />

                <div className="mt-2 space-y-1">
                  {services.map((service) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMenus}
                      className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm transition-all duration-200 hover:bg-white/[0.06] hover:pl-5 hover:text-[#F16B50] ${
                        isActive(service.href)
                          ? "bg-white/[0.05] text-[#F16B50]"
                          : "text-white/65"
                      }`}
                    >
                      {service.name}
                      <ArrowUpRight
                        size={14}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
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
              className={navClass(item.href)}
            >
              {item.name}
              <span
                className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#F16B50] transition-all duration-300 ${
                  isActive(item.href)
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="group hidden shrink-0 items-center gap-3 rounded-full bg-[#F16B50] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#151515] xl:flex"
        >
          Let's Talk
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-black/10">
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:rotate-45"
            />
          </span>
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen((prev) => !prev);
            setServicesOpen(false);
          }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="relative z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all duration-300 hover:border-[#F16B50] hover:bg-[#F16B50]/10 hover:text-[#F16B50] xl:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`absolute left-0 right-0 top-full z-10 overflow-hidden border-b border-white/10 bg-[#111111]/[0.98] shadow-2xl backdrop-blur-2xl transition-all duration-300 xl:hidden ${
            mobileOpen
              ? "visible max-h-[calc(100dvh-65px)] translate-y-0 opacity-100"
              : "invisible max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          <div className="max-h-[calc(100dvh-65px)] overflow-y-auto overscroll-contain px-5 pb-8 pt-4 sm:px-8">

            {/* Mobile Navigation */}
            <div className="space-y-1">

              {navigation.slice(0, 2).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={`flex items-center justify-between rounded-xl px-4 py-4 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-[#F16B50]/10 text-[#F16B50]"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F16B50]" />
                  )}
                </Link>
              ))}

              {/* Mobile Services */}
              <div className="rounded-xl">
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-4 text-sm font-medium transition-colors ${
                    isActive("/services")
                      ? "bg-[#000000] text-[#F16B50]"
                      : "text-white/75 hover:bg-white/5"
                  }`}
                >
                  Services
                  <ChevronDown
                    size={18}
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
                    <div className="mb-2 ml-4 space-y-1 border-l border-[#F16B50]/30 pl-4">
                      <Link
                        href="/services"
                        onClick={closeMenus}
                        className="block py-3 text-sm font-semibold text-[#F16B50]"
                      >
                        Explore All Services
                      </Link>

                      {services.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={closeMenus}
                          className={`block py-3 text-sm transition-colors hover:text-[#F16B50] ${
                            isActive(service.href)
                              ? "text-[#F16B50]"
                              : "text-white/55"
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
                  className={`flex items-center justify-between rounded-xl px-4 py-4 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "bg-[#F16B50]/10 text-[#F16B50]"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F16B50]" />
                  )}
                </Link>
              ))}
            </div>

            {/* Mobile CTA */}
            <Link
              href="/contact"
              onClick={closeMenus}
              className="group mt-6 flex items-center justify-between rounded-full bg-[#F16B50] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#dc5b43]"
            >
              Let's Talk
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <ArrowUpRight size={18} />
              </span>
            </Link>

            <p className="mt-7 text-center text-[10px] uppercase tracking-[0.25em] text-white/25">
              Creativity meets technology
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
