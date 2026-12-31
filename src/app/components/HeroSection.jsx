
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Play,
  Sparkles,
} from "lucide-react";

const features = [
  "Creative Strategy",
  "Unique Branding",
  "Digital Experiences",
];

const brands = [
  "Amayra STUDIOS",
  "CREATIVE THINKING",
  "DIGITAL INNOVATION",
  "BRAND EXPERIENCES",
  "DESIGN CULTURE",
  "TECHNOLOGY & CREATIVITY",
];

export default function HeroSection() {
  return (
    <main className="relative isolate overflow-hidden bg-[#050505] text-white">

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 -top-28 h-[520px] w-[520px] rounded-full bg-[#9A6954]/25 blur-[150px]" />

        <div className="absolute -right-48 top-40 h-[620px] w-[620px] rounded-full bg-[#A995B9]/30 blur-[160px]" />

        <div className="absolute bottom-0 left-1/2 h-[350px] w-[700px] -translate-x-1/2 rounded-full bg-[#F16B50]/[0.07] blur-[150px]" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50" />
      </div>

      {/* Hero content */}
      <section className="relative z-10 flex min-h-[760px] items-center px-5 pb-24 pt-28 sm:min-h-[790px] sm:pt-32 lg:min-h-[820px]">

        <div className="mx-auto flex w-full max-w-7xl flex-col items-center">

          {/* Announcement pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-12"
          >
            <Link
              href="/about"
              className="group flex items-center gap-3 rounded-full border border-white/60 bg-white/85 p-1.5 pr-4 text-[#171717] shadow-[0_8px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-all duration-300 hover:bg-white"
            >
              <span className="flex items-center gap-2 rounded-full bg-[#F16B50] px-4 py-2 text-xs font-semibold text-white">
                <Sparkles size={14} />
                Creative
              </span>

              <span className="text-xs font-medium sm:text-sm">
                Discover the world of Amayra Studios
              </span>

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="max-w-[1250px] text-center text-[clamp(2.8rem,7vw,6rem)] font-normal leading-[1.08] tracking-[-0.065em]"
          >
            We create meaningful
            <br className="hidden sm:block" /> brands and{" "}
            <span className="bg-gradient-to-r from-[#ffffff] via-[#F47C68] to-[#E58C78] bg-clip-text text-transparent">
              digital experiences.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-8 max-w-3xl text-center text-sm leading-7 text-white/45 sm:text-base sm:leading-8"
          >
            We combine creativity, strategy, and technology to transform
            ambitious ideas into beautiful digital experiences that inspire,
            connect, and help businesses grow.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="group flex h-[58px] items-center gap-6 rounded-full bg-[#171717] py-1 pl-7 pr-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#242424]"
            >
              Start a Project

              <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[#111] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={20} />
              </span>
            </Link>

            <Link
              href="/services"
              className="group flex h-[58px] items-center gap-4 rounded-full border border-white/80 bg-white/90 px-7 text-sm font-semibold text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#171717] text-white">
                <Play size={14} fill="currentColor" />
              </span>

              Explore Our Services
            </Link>
          </motion.div>

          {/* Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
          >
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2.5 text-xs font-medium text-white/40 sm:text-sm"
              >
                <CheckCircle2
                  size={18}
                  strokeWidth={1.7}
                  className="text-[#65B99A]"
                />
                {feature}
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Bottom marquee */}
      <section className="relative z-10 overflow-hidden   py-7">

        <div className="mb-6 text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/35 sm:text-xs">
            Creativity that moves ideas forward
          </p>
        </div>

        <div className="group flex overflow-hidden">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 animate-marquee items-center"
            >
              {brands.map((brand) => (
                <div
                  key={`${copy}-${brand}`}
                  className="mx-8 flex shrink-0 items-center gap-8 sm:mx-12"
                >
                  <span className="whitespace-nowrap text-sm font-semibold tracking-[0.17em] text-white/30 transition-colors duration-300 hover:text-[#F16B50] sm:text-base">
                    {brand}
                  </span>

                  <span className="h-2 w-2 rounded-full bg-[#F16B50]/70" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 32s linear infinite;
        }

        .group:hover .animate-marquee {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
