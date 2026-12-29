
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Palette,
  Lightbulb,
  Code2,
  Sparkles,
} from "lucide-react";

export default function WeAreTheBestSection() {
  const sectionRef = useRef(null);

  const isInView = useInView(sectionRef, {
    once: true,
    margin: "-100px",
  });

  const features = [
    {
      icon: Lightbulb,
      title: "Creative Strategy",
      description: "Ideas shaped by thoughtful strategy.",
    },
    {
      icon: Palette,
      title: "Unique Design",
      description: "Visual identities that stand apart.",
    },
    {
      icon: Code2,
      title: "Smart Development",
      description: "Digital experiences built to perform.",
    },
  ];

  const fadeUp = {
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
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F7F2] px-5 py-10 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-8xl">

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
          >
            {/* Label */}
            <motion.div variants={fadeUp}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3.5 py-2">
                <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#202020]">
                  Who We Are
                </span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              variants={fadeUp}
              className="max-w-2xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.055em] text-[#202020] sm:text-5xl md:text-[3.5rem] lg:text-[3.8rem]"
            >
              More than a studio.
              <span className="mt-1 block text-[#8A8A8A]">
                We create impact.
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-[15px] leading-8 text-[#625E5B] md:text-base"
            >
              At Amayara Studios, we believe every great idea
              deserves an exceptional digital experience.

              We bring together creativity, strategic thinking,
              and technology to build distinctive brands,
              engaging websites, and meaningful digital
              solutions that move businesses forward.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl text-[15px] leading-8 text-[#77716D] md:text-base"
            >
              From the first spark of an idea to the final
              digital experience, we turn your vision into
              something people remember.
            </motion.p>

            {/* Features */}
            {/* <motion.div
              variants={fadeUp}
              className="mt-9 grid gap-5 border-t border-[#202020]/10 pt-7 sm:grid-cols-3"
            >
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="group">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#F16B50] shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#F16B50] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.7} />
                    </div>

                    <h3 className="text-sm font-semibold tracking-tight text-[#202020]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-[#77716D]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </motion.div> */}

            {/* CTA */}
            <motion.div variants={fadeUp} className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-5 rounded-full bg-[#202020] py-2 pl-7 pr-2 text-sm font-semibold text-white transition-all duration-500 hover:bg-[#F16B50]"
              >
                <span className="tracking-wide">
                  More About Us
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F16B50] text-white transition-all duration-500 group-hover:bg-white group-hover:text-[#F16B50]">
                  <ArrowUpRight
                    size={20}
                    className="transition-transform duration-300 group-hover:rotate-45"
                  />
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 45, scale: 0.97 }}
            animate={
              isInView
                ? { opacity: 1, x: 0, scale: 1 }
                : { opacity: 0, x: 45, scale: 0.97 }
            }
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Image */}
            <div className="group relative overflow-hidden rounded-[28px] bg-[#EAE5DF]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
                alt="Creative team collaborating at Amayara Studios"
                className="h-[420px] w-full object-cover transition-transform duration-1000 group-hover:scale-105 sm:h-[520px] lg:h-[590px]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

              {/* Image Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <div className="mb-4 flex items-center gap-2 text-white">
                  <Sparkles size={17} className="text-[#F16B50]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                    Creativity meets technology
                  </span>
                </div>

                <h3 className="max-w-md text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                  Turning imagination into digital reality.
                </h3>
              </div>
            </div>


            {/* Bottom Accent */}
            <div className="absolute -bottom-3 -left-3 -z-10 h-28 w-28 rounded-bl-[30px] rounded-tr-[30px] bg-[#F16B50]/15 sm:-bottom-5 sm:-left-5 sm:h-36 sm:w-36" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
