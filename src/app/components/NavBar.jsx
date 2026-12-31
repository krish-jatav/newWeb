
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
  const [scrolled, setScrolled] = useState(false);

  const lastScrollY = useRef(0);
  const menuRef = useRef(null);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const servicesActive = isActive("/services");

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

    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  // Close menus after route change
  useEffect(() => {
    closeMenus();
    setVisible(true);
    lastScrollY.current = window.scrollY;
  }, [pathname]);

  // Outside click and Escape
  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return;

    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeMenus();
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") closeMenus();
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen, servicesOpen]);

  // Lock background scrolling on mobile
  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const navClass = (href) =>
    `group relative flex items-center py-3 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
      isActive(href)
        ? "text-white"
        : "text-white/60 hover:text-white"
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
        className={`relative mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-12 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#090909]/90 py-3 shadow-xl shadow-black/20 backdrop-blur-2xl"
            : "border-b border-white/[0.04] bg-[#090909]/70 py-4 backdrop-blur-xl sm:py-5"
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
            className="h-9 w-auto object-contain sm:h-10 lg:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:flex 2xl:gap-9">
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
                  className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-[#F16B50] transition-all duration-300 ${
                    servicesActive || servicesOpen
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
                className="flex h-8 w-7 items-center justify-center rounded-full text-white/50 transition-colors hover:text-[#F16B50]"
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
              className={`absolute left-1/2 top-full w-[350px] -translate-x-1/2 pt-4 transition-all duration-300 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-3 shadow-2xl shadow-black/50">
                <Link
                  href="/services"
                  onClick={closeMenus}
                  className="group mb-3 flex items-center justify-between rounded-xl border border-[#F16B50]/20 bg-[#F16B50]/[0.08] px-4 py-4 transition-all duration-300 hover:bg-[#F16B50]/15"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F16B50]/15 text-[#F16B50]">
                      <Sparkles size={17} />
                    </span>

                    <div>
                      <p className="text-sm font-semibold text-white">
                        Explore All Services
                      </p>
                      <p className="mt-1 text-[11px] text-white/40">
                        Discover what we create
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-[#F16B50] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <div className="mb-2 px-3 pt-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/30">
                  Our Expertise
                </div>

                <div className="space-y-1">
                  {services.map((service, index) => (
                    <Link
                      key={service.href}
                      href={service.href}
                      onClick={closeMenus}
                      className={`group flex items-center justify-between rounded-lg px-3 py-3 text-[12px] transition-all duration-200 hover:bg-white/[0.05] ${
                        isActive(service.href)
                          ? "bg-white/[0.05] text-[#F16B50]"
                          : "text-white/65 hover:pl-4 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[10px] text-white/25">
                          0{index + 1}
                        </span>
                        {service.name}
                      </span>

                      <ArrowUpRight
                        size={14}
                        className="opacity-0 text-[#F16B50] transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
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
          className="group hidden shrink-0 items-center gap-3 rounded-full border border-[#F16B50] bg-[#F16B50] py-2 pl-5 pr-2 text-[12px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-black xl:flex"
        >
          Let's Talk

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-all duration-300 group-hover:bg-black/10">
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
          className="relative z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-all duration-300 hover:border-[#F16B50] hover:text-[#F16B50] xl:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {/* Mobile Menu */}
        <div
          className={`absolute left-0 right-0 top-full z-10 overflow-hidden border-b border-white/10 bg-[#0c0c0c] shadow-2xl backdrop-blur-2xl transition-all duration-300 xl:hidden ${
            mobileOpen
              ? "visible max-h-[calc(100dvh-65px)] translate-y-0 opacity-100"
              : "invisible max-h-0 -translate-y-2 opacity-0"
          }`}
        >
          <div className="max-h-[calc(100dvh-65px)] overflow-y-auto overscroll-contain px-5 pb-8 pt-5 sm:px-8">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35">
                Navigation
              </span>

             
            </div>

            <div className="space-y-1">
              {navigation.slice(0, 2).map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={`flex items-center justify-between rounded-xl px-4 py-4 text-sm font-medium transition-all ${
                    isActive(item.href)
                      ? "bg-[#F16B50]/10 text-[#F16B50]"
                      : "text-white/70 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[10px] text-white/25">
                      0{index + 1}
                    </span>
                    {item.name}
                  </span>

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
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-4 text-sm font-medium transition-all ${
                    servicesActive
                      ? "bg-[#F16B50] text-[#F16B50]"
                      : "text-white/70 hover:bg-white/[0.04]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[10px] text-white/25">03</span>
                    Services
                  </span>

                  <ChevronDown
                    size={17}
                    className={`transition-transform duration-300 ${
                      servicesOpen ? "rotate-180 text-[#F16B50]" : ""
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
                    <div className="mb-2 ml-5 space-y-1 border-l border-[#F16B50]/30 pl-4">
                      <Link
                        href="/services"
                        onClick={closeMenus}
                        className="block py-3 text-xs font-semibold text-[#F16B50]"
                      >
                        Explore All Services
                      </Link>

                      {services.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={closeMenus}
                          className={`block py-3 text-xs transition-colors hover:text-[#F16B50] ${
                            isActive(service.href)
                              ? "text-[#F16B50]"
                              : "text-white/50"
                          }`}
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {navigation.slice(2).map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={`flex items-center justify-between rounded-xl px-4 py-4 text-sm font-medium transition-all ${
                    isActive(item.href)
                      ? "bg-[#F16B50]/10 text-[#F16B50]"
                      : "text-white/70 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-[10px] text-white/25">
                      0{index + 4}
                    </span>
                    {item.name}
                  </span>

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
              className="group mt-6 flex items-center justify-between rounded-full bg-[#F16B50] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-black"
            >
              Let's Talk

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-black/10">
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:rotate-45"
                />
              </span>
            </Link>

            <p className="mt-7 text-center text-[9px] uppercase tracking-[0.3em] text-white/25">
              Creativity meets technology
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
