"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  Star,
} from "lucide-react";

const services = [
  {
    id: "01",
    title: "AI & Intelligent Solutions",
    subtitle: "Intelligent technology for smarter businesses",
    description:
      "Build smarter workflows with AI-powered applications, intelligent automation, and custom solutions designed around your business.",
    href: "/services/ai-intelligent-solutions",
    color: "#F16B50",
  },
  {
    id: "02",
    title: "Software & SaaS Development",
    subtitle: "Custom software, ERP, CRM and SaaS platforms",
    description:
      "We develop scalable software, enterprise applications, and SaaS platforms that simplify operations and support business growth.",
    href: "/services/software-enterprise-saas",
    color: "#5686B7",
  },
  {
    id: "03",
    title: "Web & Mobile Development",
    subtitle: "Websites, applications and digital products",
    description:
      "Create engaging digital experiences with modern websites, responsive web applications, and high-performance mobile apps.",
    href: "/services/app-development",
    color: "#478B70",
  },
  {
    id: "04",
    title: "AR / VR / MR Solutions",
    subtitle: "Immersive experiences and interactive technology",
    description:
      "Bring ideas to life through immersive experiences, interactive environments, and next-generation digital solutions.",
    href: "/services/ar-vr-mr",
    color: "#8873C9",
  },
];

export default function HeroSection() {
  const [activeService, setActiveService] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#000000] px-5 pb-16 pt-32 text-white sm:px-8 lg:px-12 lg:pt-36">

      {/* Background Graphics */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "75px 75px",
          }}
        />

        {/* Soft Glows */}
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#F16B50]/10 blur-[150px]" />

        <div className="absolute right-0 top-40 h-[450px] w-[450px] rounded-full bg-[#5686B7]/10 blur-[150px]" />

        {/* Circular Lines */}
        <div className="absolute -right-[250px] top-[180px] h-[700px] w-[700px] rounded-full border border-white/[0.045]" />
        <div className="absolute -right-[190px] top-[240px] h-[580px] w-[580px] rounded-full border border-white/[0.055]" />
        <div className="absolute -right-[130px] top-[300px] h-[460px] w-[460px] rounded-full border border-white/[0.065]" />
        <div className="absolute -right-[70px] top-[360px] h-[340px] w-[340px] rounded-full border border-white/[0.07]" />

        {/* Accent Circular Lines */}
        <div className="absolute right-[12%] top-[210px] h-[500px] w-[500px] rounded-full border border-dashed border-[#F16B50]/25" />

        <div className="absolute right-[32%] top-[250px] h-[400px] w-[400px] rounded-full border border-dashed border-[#5686B7]/30" />

        {/* Vertical Accent */}
        <div className="absolute right-[48%] top-[30%] hidden h-[480px] border-l border-dashed border-[#478B70]/40 lg:block" />
      </div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 xl:gap-16"
      >

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* Eyebrow */}
          <motion.div
            variants={itemVariants}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-2 w-2 rounded-full bg-[#F16B50] shadow-[0_0_12px_#F16B50]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/50">
              Amayara Studios · Creative Technology
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="max-w-[850px] text-[42px] font-semibold leading-[1.08] tracking-[-0.065em] text-white sm:text-5xl md:text-6xl lg:text-[clamp(3.5rem,5.3vw,5.5rem)]"
          >
            We create
            <br />
            meaningful digital
            <br />
            <span className="text-[#333333]">
              experiences.
            </span>
          </motion.h1>

          {/* Description and CTA */}
          <motion.div
            variants={itemVariants}
            className="mt-12 max-w-[650px] lg:mt-28"
          >
            <p className="max-w-[610px] text-base leading-8 text-white/60 sm:text-lg">
              We combine creativity, strategy, and technology to
              transform ambitious ideas into meaningful digital
              experiences that inspire, connect, and grow businesses.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center">

              <Link
                href="/contact"
                className="group inline-flex min-h-[56px] items-center justify-between gap-8 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F16B50] hover:text-white"
              >
                Start a Project

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              <Link
                href="/services"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-white/65 transition-colors hover:text-[#F16B50]"
              >
                Explore Our Services

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </Link>
            </div>

            {/* Rating / Trust */}
            <div className="mt-11 flex flex-wrap items-center gap-4 border-t border-white/10 pt-7">

              <div className="flex items-center gap-1 text-[#F16B50]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    fill="currentColor"
                    strokeWidth={1}
                  />
                ))}
              </div>

              <p className="text-xs font-medium text-white/55 sm:text-sm">
                Creativity meets technology. Ideas become impact.
              </p>
            </div>
          </motion.div>
        </div>

        {/* RIGHT SERVICES */}
        <motion.div
          variants={itemVariants}
          className="relative z-10 lg:mt-40"
        >

          {/* Section Label */}
          <div className="mb-5 flex items-center justify-between">
            <span className="text-xs font-medium text-white/60">
              What we do
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
              01 — 04
            </span>
          </div>

          {/* Service Cards */}
          <div className="space-y-2.5">
            {services.map((service, index) => {
              const isOpen = activeService === service.id;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.35 + index * 0.12,
                  }}
                  className={`group overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-white/20 bg-[#191919]"
                      : "border-white/[0.12] bg-[#111111]/80 hover:border-white/25 hover:bg-[#191919]"
                  }`}
                >
                  {/* Card Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveService(isOpen ? null : service.id)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    {/* Color Indicator */}
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: service.color,
                        boxShadow: `0 0 14px ${service.color}65`,
                      }}
                    />

                    {/* Text */}
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold tracking-tight text-white sm:text-base">
                        {service.title}
                      </span>

                      <span className="mt-1 block text-xs leading-5 text-white/45 sm:text-sm">
                        {service.subtitle}
                      </span>
                    </span>

                    {/* Arrow */}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition-all duration-300 group-hover:border-[#F16B50]/40 group-hover:text-[#F16B50]">
                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  {/* Expandable Content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <div className="px-5 pb-5 pl-10 sm:px-6 sm:pl-12">
                          <p className="text-sm leading-7 text-white/50">
                            {service.description}
                          </p>

                          <Link
                            href={service.href}
                            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#F16B50] transition-all hover:gap-3"
                          >
                            Explore Service
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Note */}
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-[#F16B50]" />
              <span className="text-xs text-white/45">
                Built around your vision
              </span>
            </div>

            <Link
              href="/services"
              className="text-xs font-semibold text-white/60 transition-colors hover:text-[#F16B50]"
            >
              View all services
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}