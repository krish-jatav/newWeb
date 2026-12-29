
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
  MoveUpRight,
  Sparkles,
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
    <footer className="relative overflow-hidden bg-[#101010] px-5 pt-16 text-white sm:px-8 md:px-12 md:pt-20 lg:px-20">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#F16B50]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[350px] w-[350px] rounded-full bg-[#8873C9]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px]">

        {/* CTA Section */}
        {/* <div className="mb-16 flex flex-col justify-between gap-8 border-b border-white/10 pb-14 md:mb-20 md:flex-row md:items-end md:pb-20">

          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F16B50]/20 bg-[#F16B50]/10 px-4 py-2">
              <Sparkles size={14} className="text-[#F16B50]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F16B50]">
                Have a project in mind?
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Let's make something
              <br />
              <span className="text-[#F16B50]">extraordinary.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/50 sm:text-base">
              Great ideas deserve great execution. Let's collaborate
              and turn your vision into something meaningful.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#F16B50] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#101010]"
          >
            Start a Project
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#101010]/10">
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </Link>

        </div> */}

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-16 lg:pb-16">

          {/* Brand */}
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

            <p className="mt-6 max-w-md text-sm leading-7 text-white/50">
              We bring creativity and technology together to build
              meaningful digital experiences. From intelligent
              solutions to innovative applications, we turn ideas
              into impactful possibilities.
            </p>

            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#F16B50] transition-colors hover:text-white"
            >
              Discover our story
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Explore
            </h3>

            <ul className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors duration-300 hover:text-[#F16B50]"
                  >
                    {link.name}
                    <MoveUpRight
                      size={12}
                      className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Get in touch
            </h3>

            <p className="mb-6 max-w-xs text-sm leading-7 text-white/50">
              Have an idea, a question, or a project in mind?
              We'd love to hear from you.
            </p>

            <a
              href="mailto:info@amayara.com"
              className="group inline-flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-[#F16B50]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-[#F16B50]/50 group-hover:bg-[#F16B50]/10">
                <Mail size={17} className="text-[#F16B50]" />
              </span>
              info@amayara.com
            </a>

            {/* Social Media */}
            <div className="mt-9">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                Follow our journey
              </p>

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      aria-label={social.name}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 hover:-translate-y-1 hover:border-[#F16B50] hover:bg-[#F16B50] hover:text-white"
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
              className="transition-colors hover:text-[#F16B50]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-[#F16B50]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-center text-xs text-white/40 md:text-right">
            Designed with{" "}
            <span className="text-[#F16B50]">♥</span> by{" "}
            <span className="font-medium text-white/65">
              Amayara Studios
            </span>
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
