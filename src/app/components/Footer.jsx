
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

  const serviceLinks = [
    { name: "AI & Intelligent Solutions", href: "/services/ai-intelligent-solutions" },
    { name: "Software & SaaS", href: "/services/software-enterprise-saas" },
    { name: "Web & App Development", href: "/services/app-development" },
    { name: "AR / VR / MR", href: "/services/ar-vr-mr" },
    { name: "UI/UX Design", href: "/services/ui-ux-design" },
  ];

  const socialLinks = [
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Facebook", href: "#", icon: Facebook },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-white px-5 pt-14 text-[#16171B] sm:px-8 sm:pt-16 md:px-12 md:pt-20 lg:px-16 xl:px-20">

      {/* Subtle Background Details */}
      <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-72 w-72 rounded-full bg-[#F16B50]/[0.045] blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-20 -z-10 h-72 w-72 rounded-full bg-[#8873C9]/[0.045] blur-[100px]" />

      <div className="mx-auto w-full max-w-[1440px]">

        

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-11 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-[1.45fr_0.8fr_1.05fr_1fr] lg:gap-10 xl:gap-16">

          {/* Brand */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">

            <Link href="/" className="inline-flex items-center">
              <img
                src="/fulllogo.png"
                alt="Amayra Studios"
                width={250}
                height={100}
                className="h-auto w-[175px] object-contain sm:w-[195px] lg:w-[190px] xl:w-[220px]"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#77716D]">
              We bring creativity and technology together to build
              meaningful digital experiences. From intelligent
              solutions to innovative applications, we turn ideas
              into impactful possibilities.
            </p>

            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#16171B] transition-colors hover:text-[#F16B50]"
            >
              Discover our story
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            {/* Social Links */}
            <div className="mt-8">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9999A0]">
                Follow our journey
              </p>

              <div className="flex items-center gap-2.5">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#16171B]/10 bg-white text-[#63666F] transition-all duration-300 hover:-translate-y-1 hover:border-[#16171B] hover:bg-[#16171B] hover:text-white"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Explore */}
          <div className="min-w-0">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9999A0]">
              Explore
            </h3>

            <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-1 sm:gap-y-5">
              {quickLinks.map((link, index) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#63666F] transition-all duration-300 hover:translate-x-1 hover:text-[#16171B]"
                  >
                    <span className="hidden text-[9px] text-[#F16B50]/70 sm:inline">
                      0{index + 1}
                    </span>
                    {link.name}
                    <MoveUpRight
                      size={12}
                      className="shrink-0 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="min-w-0">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9999A0]">
              What We Do
            </h3>

            <ul className="space-y-4">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-start gap-1.5 text-sm leading-6 text-[#63666F] transition-colors duration-300 hover:text-[#F16B50]"
                  >
                    <span>{link.name}</span>
                    <MoveUpRight
                      size={12}
                      className="mt-1 shrink-0 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="min-w-0">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9999A0]">
              Get in touch
            </h3>

            <div className="rounded-2xl border border-[#16171B]/[0.07] bg-[#F8F7F2] p-5 sm:p-6">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#F16B50] shadow-sm">
                <Mail size={19} />
              </div>

              <p className="text-sm font-semibold text-[#16171B]">
                Have a project in mind?
              </p>

              <p className="mt-2 text-xs leading-6 text-[#77716D]">
                We'd love to hear your ideas and explore how we can help.
              </p>

              <a
                href="mailto:info@Amayra.com"
                className="mt-5 inline-flex max-w-full items-center gap-2 text-sm font-semibold text-[#16171B] transition-colors hover:text-[#F16B50]"
              >
                <span className="break-all">info@Amayra.com</span>
                <ArrowUpRight size={15} className="shrink-0" />
              </a>

              <div className="mt-5 flex items-center gap-2 border-t border-[#16171B]/10 pt-4">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#478B70] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#478B70]" />
                </span>
                <span className="text-[10px] font-semibold text-[#63666F]">
                  Available for new projects
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Large Wordmark */}
        <div className="relative mt-12 overflow-hidden border-b border-[#16171B]/10 ">
          <h2 className="select-none whitespace-nowrap text-center text-[16.5vw] font-bold leading-[0.78] tracking-[0.095em] text-[#16171B]/[0.045] sm:text-[15vw] md:text-[13.5vw] lg:text-[13.5vw] xl:text-[11.5vw]">
           AMAYRA
          </h2>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center gap-4 py-6 text-center md:flex-row md:justify-between md:gap-5 md:text-left">

          <p className="text-[11px] leading-6 text-[#77716D]">
            © {currentYear} Amayra Studios. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[11px] text-[#77716D]">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#16171B]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-[#16171B]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-[11px] text-[#77716D]">
            Designed with{" "}
            <span className="text-[#F16B50]">♥</span> by{" "}
            <span className="font-semibold text-[#16171B]">
              Amayra Studios
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
