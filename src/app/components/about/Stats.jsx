
"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  GraduationCap,
  Landmark,
  ShoppingBag,
  Factory,
  Clapperboard,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import Heading from "../Heading";

const industries = [
  {
    id: "01",
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Enhancing healthcare experiences through intelligent platforms, digital health solutions and connected technologies.",
    label: "DIGITAL HEALTH",
    accent: "#E66D53",
    bg: "#F5DDD5",
    href: "/industries/healthcare",
  },
  {
    id: "02",
    icon: GraduationCap,
    title: "Education & Learning",
    description:
      "Transforming education with interactive learning platforms, virtual classrooms and immersive experiences.",
    label: "SMART EDUCATION",
    accent: "#8873C9",
    bg: "#EAE5F7",
    href: "/industries/education",
  },
  {
    id: "03",
    icon: Landmark,
    title: "Banking & Finance",
    description:
      "Building secure, scalable digital experiences that simplify financial operations and improve customer engagement.",
    label: "FINANCIAL TECHNOLOGY",
    accent: "#478B70",
    bg: "#DCECE3",
    href: "/industries/banking-finance",
  },
  {
    id: "04",
    icon: ShoppingBag,
    title: "Retail & E-commerce",
    description:
      "Creating seamless shopping experiences with intelligent commerce platforms and customer-focused digital solutions.",
    label: "DIGITAL COMMERCE",
    accent: "#BB863A",
    bg: "#F5E9CE",
    href: "/industries/retail-ecommerce",
  },
  {
    id: "05",
    icon: Factory,
    title: "Manufacturing",
    description:
      "Driving operational efficiency through connected systems, intelligent automation and modern industrial technology.",
    label: "SMART INDUSTRY",
    accent: "#5686B7",
    bg: "#DFEAF5",
    href: "/industries/manufacturing",
  },
  {
    id: "06",
    icon: Clapperboard,
    title: "Media & Entertainment",
    description:
      "Delivering engaging digital experiences through creative platforms, immersive content and modern technologies.",
    label: "CREATIVE EXPERIENCES",
    accent: "#B66E9A",
    bg: "#F2E0EA",
    href: "/industries/media-entertainment",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function IndustriesSection() {
  return (
    <section
      id="industries"
      className="relative overflow-hidden  px-5 py-10 md:px-12  lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
      {/* Section Heading */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="mx-auto mb-14 max-w-3xl text-center"
>
  {/* Section Label */}
  <div className=" flex items-center justify-center gap-3">
   <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3 py-1.5">
  {/* <Sparkles size={12} className="text-[#8873C9]" /> */}

  <span className="text-[10px] font-semibold tracking-[0.18em] text-black">
    INDUSTRIES WE SERVE
  </span>
</div>
  </div>

  {/* Reusable Heading */}
  <Heading
    headingText="Innovation across every industry."
    tag="h2"
    align="center"
  />

  {/* Description */}
  <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
    Every industry has unique challenges. We combine creative
    thinking and modern technology to build meaningful digital
    solutions that help businesses evolve and grow.
  </p>
</motion.div>

        {/* Industries Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <motion.div
                key={industry.id}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <a
                  href={industry.href}
                  className="group relative flex min-h-[290px] h-full flex-col overflow-hidden rounded-[26px] border border-black/[0.04] p-6 md:p-7"
                  style={{ backgroundColor: industry.bg }}
                >
                  {/* Decorative Circles */}
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border opacity-20 transition-transform duration-700 group-hover:scale-125"
                    style={{ borderColor: industry.accent }}
                  />

                  <div
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-[0.07] transition-transform duration-700 group-hover:scale-150"
                    style={{ backgroundColor: industry.accent }}
                  />

                  {/* Card Header */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/70 shadow-sm transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
                      style={{ color: industry.accent }}
                    >
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <span className="text-xs font-semibold tracking-widest text-black/30">
                      /{industry.id}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10 mt-9 flex-1">
                    <span
                      className="text-[9px] font-bold tracking-[0.17em]"
                      style={{ color: industry.accent }}
                    >
                      {industry.label}
                    </span>

                    <h3 className="mt-3 text-xl font-semibold leading-snug text-[#202020] transition-colors duration-300 group-hover:text-[#F16B50]">
                      {industry.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#625E5B]">
                      {industry.description}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-black/10 pt-4">
                    <span className="text-xs font-semibold text-[#292524]">
                      Explore Industry
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#202020] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#202020] group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>

                  {/* Decorative Number */}
                  <span className="pointer-events-none absolute -bottom-10 -right-2 text-[120px] font-bold leading-none text-black/[0.035]">
                    {industry.id}
                  </span>
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex flex-col gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm font-medium text-[#625E5B]">
            Different industries. One vision. Smarter possibilities.
          </p>

          <div className="flex items-center gap-2 text-sm font-semibold text-[#F16B50]">
            <span>Let's shape what's next</span>
            <Sparkles size={16} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
