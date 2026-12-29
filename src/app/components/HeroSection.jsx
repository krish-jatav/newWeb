
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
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
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F8E8E2] px-5 pb-16 pt-32">

      {/* Background Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#131312] via-[#000000] to-[#000000]" />

      {/* Soft Background Blurs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#F5B9A9]/30 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#DCC9E9]/40 blur-[100px]" />

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center"
      >

        {/* Announcement Badge */}
        <motion.div variants={itemVariants}>
          <Link
            href="/about"
            className="group mb-8 inline-flex items-center gap-3 rounded-full border border-white/80 bg-white p-1.5 pr-4 shadow-sm backdrop-blur-md transition hover:bg-white"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-[#F16B50] px-3 py-1.5 text-xs font-semibold text-white">
              <Sparkles size={12} />
              Creative
            </span>

            <span className="text-xs font-medium text-[#292323] sm:text-sm">
              Discover the world of Amayara Studios
            </span>

            <ArrowRight
              size={15}
              className="text-[#292323] transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="max-w-5xl text-4xl  leading-[1.13] tracking-[-0.045em] text-[#f3f3f3] sm:text-5xl md:text-6xl lg:text-[76px]"
        >
          We create meaningful

          <span className="block">
            brands and{" "}
            <span className="text-[#F16B50]">
              digital experiences.
            </span>
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#ffff] sm:text-base md:text-lg"
        >
          We combine creativity, strategy, and technology to
          transform ambitious ideas into beautiful digital
          experiences that inspire, connect, and grow businesses.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link
            href="/contact"
            className="group flex min-w-[185px] border items-center justify-between gap-5 rounded-full bg-[#171717] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F16B50]"
          >
            Start a Project

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#171717] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={17} />
            </span>
          </Link>

          {/* <Link
            href="/services"
            className="group flex min-w-[185px] items-center justify-center gap-3 rounded-full border border-white bg-white/80 px-6 py-4 text-sm font-semibold text-[#171717] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#171717] text-white">
              <Play size={12} fill="currentColor" />
            </span>

            Explore Our Services
          </Link> */}
        </motion.div>

        {/* Trust / Services Information */}
        <motion.div
          variants={itemVariants}
          className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
        >
          {[
            "Creative Strategy",
            "Unique Branding",
            "Digital Experiences",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-xs font-medium text-[#ffff]"
            >
              <CheckCircle2
                size={15}
                className="text-[#4A9B75]"
              />

              {item}
            </div>
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
}
