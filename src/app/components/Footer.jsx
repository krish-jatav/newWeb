
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  MoveUpRight,
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Industries", href: "/industries" },
    { name: "Insights", href: "/insights" },
    { name: "Contact Us", href: "/contact" },
  ];

  const socialLinks = [
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Facebook", href: "#", icon: Facebook },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#080808] px-5 pt-16 text-white sm:px-8 md:px-12 md:pt-20 lg:px-20">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-[#F16B50]/[0.07] blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px]">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-16 lg:pb-20">

          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1">

            <Link href="/" className="inline-flex items-center">
              <img
                src="/fulllogo.png"
                alt="Amayara Studios"
                width={250}
                height={100}
                className="h-auto w-[190px] object-contain sm:w-[220px] md:w-[240px]"
              />
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
              We bring creativity and technology together to build
              meaningful digital experiences. From intelligent
              solutions to innovative applications, we turn ideas
              into impactful possibilities.
            </p>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#F16B50] transition-colors duration-300 hover:text-white"
            >
              Let's work together
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Explore
            </h3>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors duration-300 hover:text-[#F16B50]"
                  >
                    {link.name}
                    <MoveUpRight
                      size={12}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Get in touch
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-7 text-white/55">
              Have an idea or a project in mind? Let's create
              something meaningful together.
            </p>

            <a
              href="mailto:info@amayara.com"
              className="group inline-flex items-center gap-3 break-all text-sm text-white/80 transition-colors duration-300 hover:text-[#F16B50]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-[#F16B50]/50 group-hover:bg-[#F16B50]/10">
                <Mail size={17} className="text-[#F16B50]" />
              </span>
              info@amayara.com
            </a>

            {/* Social Links */}
            <div className="mt-8">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-white/35">
                Follow us
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-[#F16B50] hover:bg-[#F16B50] hover:text-white"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">

          <p className="text-center text-xs leading-6 text-white/40 md:text-left">
            © {new Date().getFullYear()} Amayara Studios. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-white/40">
            <Link
              href="/privacy-policy"
              className="transition-colors duration-300 hover:text-[#F16B50]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors duration-300 hover:text-[#F16B50]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-center text-xs text-white/40 md:text-right">
            Designed with <span className="text-[#F16B50]">♥</span> by Amayara Studios
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
