
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative isolate  py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto  overflow-hidden  border border-white/10 border-b-[#F16B50]/50 bg-[#111111] px-7 py-12 text-white shadow-2xl sm:px-10 md:px-14 md:py-16"
      >
        {/* Background Decorations */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-40 h-[380px] w-[380px] rounded-full border border-white/[0.06]" />
          <div className="absolute -right-10 -top-28 h-[280px] w-[280px] rounded-full border border-white/[0.06]" />
          <div className="absolute -bottom-40 -left-20 h-[350px] w-[350px] rounded-full bg-[#F16B50]/10 blur-[100px]" />
          <div className="absolute right-[25%] top-0 h-60 w-60 rounded-full bg-[#8873C9]/10 blur-[100px]" />
        </div>

        {/* Decorative Sparkle */}
        <div className="absolute right-8 top-8 hidden text-[#A78BFA]/50 md:block">
          <Sparkles size={42} strokeWidth={1} />
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          {/* Content */}
          <div className="max-w-2xl">
            {/* Label */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F16B50]/30 bg-[#F16B50]/10 px-3.5 py-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F16B50]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F16B50] sm:text-[10px]">
                Let's work together
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-xl text-2xl font-semibold leading-[1.2] tracking-[-0.035em] sm:text-3xl md:text-4xl lg:text-5xl">
              Have a vision?
              <span className="mt-1.5 block text-[#F16B50]">
                Let's bring it to life.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-lg text-xs leading-7 text-white/55 sm:text-sm sm:leading-8">
              Great ideas start with a conversation. Tell us what
              you're imagining, and let's create something meaningful
              together.
            </p>
          </div>

          {/* CTA Button */}
          <div className="shrink-0 lg:pt-8">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 rounded-full border border-[#F16B50]/70 bg-[#F16B50] py-1.5 pl-6 pr-1.5 text-xs font-semibold text-white shadow-lg shadow-[#F16B50]/10 transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#111111] hover:shadow-[0_12px_35px_rgba(241,107,80,0.2)] sm:text-sm"
            >
              <span>Start a project</span>

              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#F16B50] transition-all duration-300 group-hover:bg-[#F16B50] group-hover:text-white">
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>

            <p className="mt-4 text-xs text-white/35 lg:text-right">
              Your next big idea starts here.
            </p>
          </div>
        </div>

     
      </motion.div>
    </section>
  );
};

export default CTASection;
