
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Factory,
  Building2,
} from "lucide-react";

const industries = [
  {
    number: "01",
    title: "Education & E-Learning",
    description:
      "Transform learning experiences with intelligent digital platforms, interactive content, and technology-driven education solutions.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: GraduationCap,
    tags: ["E-Learning", "LMS", "Digital Classrooms"],
    color: "bg-[#FCE8E2]",
    iconColor: "text-[#E76B50]",
  },
  {
    number: "02",
    title: "Healthcare & Wellness",
    description:
      "Build connected healthcare experiences through intuitive applications, secure platforms, and smarter digital solutions.",
    image: "https://images.unsplash.com/photo-1626748918365-2b1cbfad240a?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: HeartPulse,
    tags: ["HealthTech", "Patient Apps", "Digital Care"],
    color: "bg-[#E5F0EA]",
    iconColor: "text-[#43866A]",
  },
  {
    number: "03",
    title: "Banking & Finance",
    description:
      "Enable seamless financial experiences with secure applications, intelligent automation, and scalable financial technology.",
    image: "https://images.unsplash.com/photo-1726065235158-d9c3f817f331?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: Landmark,
    tags: ["FinTech", "Automation", "Security"],
    color: "bg-[#E8EBF8]",
    iconColor: "text-[#6675B8]",
  },
  {
    number: "04",
    title: "Retail & E-Commerce",
    description:
      "Create engaging shopping journeys with powerful e-commerce platforms, customer-focused experiences, and smart integrations.",
    image: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: ShoppingBag,
    tags: ["E-Commerce", "RetailTech", "Customer Experience"],
    color: "bg-[#F8EEDC]",
    iconColor: "text-[#C58B37]",
  },
  {
    number: "05",
    title: "Manufacturing & Industry",
    description:
      "Improve business operations with connected systems, process automation, and technology that supports industrial growth.",
    image: "https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: Factory,
    tags: ["Industry 4.0", "Automation", "Smart Operations"],
    color: "bg-[#E5EEF4]",
    iconColor: "text-[#4F829F]",
  },
  {
    number: "06",
    title: "Corporate & Enterprises",
    description:
      "Empower organizations with enterprise software, digital transformation, and scalable solutions built around business goals.",
    image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    icon: Building2,
    tags: ["Enterprise", "SaaS", "Digital Transformation"],
    color: "bg-[#F0E8F6]",
    iconColor: "text-[#9366AE]",
  },
];

export default function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndustry = industries[activeIndex];
  const ActiveIcon = activeIndustry.icon;

  return (
    <section className="overflow-hidden bg-[#F8F7F2] px-5 py-20 md:px-10 lg:px-14 lg:py-10">
      <div className="mx-auto grid  grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

        {/* LEFT SIDE */}
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F16B50]/30 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#202020]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F16B50]" />
              OUR EXPERTISE
            </span>

            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.055em] text-[#171717]  lg:text-5xl">
              Industries
              <span className=" px-3 text-[#8A8A8A]">
                we work in.
              </span>
            </h2>

            {/* <p className="mt-5 max-w-md text-sm leading-7 text-[#777777] md:text-base">
              Different industries. Different challenges.
              One creative approach to building meaningful
              digital solutions.
            </p> */}
          </motion.div>

          {/* DYNAMIC INDUSTRY IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative  aspect-[1.35/1] mt-5 overflow-hidden rounded-2xl bg-[#EAE8E1] sm:aspect-[1.5/1]  lg:aspect-[1.35/1]"
          >
            <AnimatePresence mode="sync">
              <motion.img
                key={activeIndustry.number}
                src={activeIndustry.image}
                alt={activeIndustry.title}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{
                  opacity: { duration: 0.5 },
                  scale: {
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* IMAGE INFORMATION */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <div className="min-w-0">
                <motion.div
                  key={activeIndustry.number + "-tags"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mb-3 flex flex-wrap gap-2"
                >
                  {activeIndustry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[9px] font-medium tracking-wide text-white backdrop-blur-md sm:text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <motion.h3
                  key={activeIndustry.number + "-title"}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {activeIndustry.title}
                </motion.h3>
              </div>

              <motion.div
                key={activeIndustry.number + "-icon"}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${activeIndustry.color} ${activeIndustry.iconColor}`}
              >
                <ActiveIcon size={23} strokeWidth={1.7} />
              </motion.div>
            </div>

            {/* IMAGE NUMBER */}
            <span className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-md">
              {activeIndustry.number} / 06
            </span>
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-center lg:pt-2">

          <div className="mb-5 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#888888]">
              INDUSTRIES WE SERVE
            </span>

            <span className="text-xs tabular-nums text-[#999999]">
              {activeIndustry.number} / 06
            </span>
          </div>

          {/* INDUSTRY LIST */}
          <div className="border-t border-[#202020]/15">
            {industries.map((industry, index) => {
              const isActive = activeIndex === index;
              const Icon = industry.icon;

              return (
                <motion.button
                  key={industry.number}
                  type="button"
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) {
                      setActiveIndex(index);
                    }
                  }}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ x: 4 }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 22,
                  }}
                  className={`group grid w-full grid-cols-[32px_1fr_35px] items-center gap-3 border-b border-[#202020]/15 py-5 text-left transition-colors duration-300 sm:grid-cols-[45px_1fr_35px] sm:gap-4 sm:py-6 ${
                    isActive ? "text-[#F16B50]" : "text-[#171717]"
                  }`}
                >
                  {/* NUMBER */}
                  <span
                    className={`text-[10px] font-medium tabular-nums transition-colors duration-300 ${
                      isActive ? "text-[#F16B50]" : "text-[#AAAAAA]"
                    }`}
                  >
                    {industry.number}
                  </span>

                  {/* TITLE AND DESCRIPTION */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon
                        size={17}
                        strokeWidth={1.8}
                        className={`shrink-0 transition-colors duration-300 ${
                          isActive
                            ? industry.iconColor
                            : "text-[#999999]"
                        }`}
                      />

                      <span
                        className={`text-base font-semibold  transition-all duration-300 sm:text-xl ${
                          isActive
                            ? "translate-x-1 text-[#F16B50]"
                            : "text-[#171717] group-hover:text-[#F16B50]"
                        }`}
                      >
                        {industry.title}
                      </span>
                    </div>
{/* 
                    <p
                      className={`mt-2 text-xs leading-5 transition-colors duration-300 sm:text-sm sm:leading-6 ${
                        isActive ? "text-[#555555]" : "text-[#929292]"
                      }`}
                    >
                      {industry.description}
                    </p> */}
                  </div>

                  {/* ARROW */}
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 bg-[#F16B50] text-white"
                        : "text-[#AAAAAA] group-hover:translate-x-1 group-hover:text-[#F16B50]"
                    }`}
                  >
                    <ArrowUpRight size={19} strokeWidth={1.7} />
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* BOTTOM NOTE */}
          <div className="mt-7 flex items-center justify-between gap-4">
            <p className="max-w-sm text-xs leading-6 text-[#888888]">
              Have a unique industry or an ambitious idea?
              Let's explore what's possible together.
            </p>

            <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white sm:flex">
              <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}