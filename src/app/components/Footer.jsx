
import Link from "next/link";
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Facebook,
  Mail,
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

  return (
    <footer className="bg-[#000000] px-5 pb-6 pt-16 text-white md:px-12 lg:px-20">

      <div className="mx-auto max-w-8xl">

        {/* Main Footer */}
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.8fr] lg:gap-20">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="text-3xl font-bold tracking-tight">
                Amayara
                <span className="text-[#F16B50]">.</span>
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.35em] text-white/50">
                Studios
              </span>
            </Link>

            <p className="mt-7 max-w-md text-sm leading-7 text-white/60">
              We bring creativity and technology together to build
              meaningful digital experiences. From intelligent
              solutions to innovative applications, we turn ideas
              into impactful possibilities.
            </p>

            <Link
              href="/contact"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#F16B50] transition-colors hover:text-white"
            >
              Let's work together
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Explore
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors duration-300 hover:text-[#F16B50]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Get in touch
            </h3>

            <p className="mb-5 max-w-xs text-sm leading-6 text-white/60">
              Have a project in mind? We'd love to hear about it.
            </p>

            <a
              href="mailto:info@amayara.com"
              className="group inline-flex items-center gap-3 text-sm text-white/80 transition-colors hover:text-[#F16B50]"
            >
              <Mail size={17} className="text-[#F16B50]" />
              info@amayara.com
            </a>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#F16B50] hover:bg-[#F16B50] hover:text-white"
              >
                <Instagram size={17} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#F16B50] hover:bg-[#F16B50] hover:text-white"
              >
                <Linkedin size={17} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-[#F16B50] hover:bg-[#F16B50] hover:text-white"
              >
                <Facebook size={17} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-6 md:flex-row md:items-center md:justify-between">

          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Amayara Studios. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs text-white/40">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="text-xs text-white/40">
            Designed with <span className="text-[#F16B50]">♥</span> by Amayara Studios
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
