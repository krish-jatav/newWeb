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
  Target,
  Users,
  Rocket,
  CheckCircle2,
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
      description:
        "We understand your goals, explore new possibilities, and shape ideas into meaningful digital strategies.",
      color: "#F16B50",
      bg: "#FCEBE6",
    },
    {
      icon: Palette,
      title: "Unique Design",
      description:
        "We create thoughtful visual experiences that communicate your identity and connect with your audience.",
      color: "#8873C9",
      bg: "#EEEAF8",
    },
    {
      icon: Code2,
      title: "Smart Development",
      description:
        "We build reliable, scalable, and performance-focused digital solutions using modern technologies.",
      color: "#478B70",
      bg: "#E8F1EB",
    },
  ];

  const differences = [
    {
      icon: Target,
      title: "Purpose-driven approach",
      description:
        "Every decision starts with understanding your business, audience, and long-term objectives.",
    },
    {
      icon: Users,
      title: "Collaboration first",
      description:
        "We work closely with our clients, keeping communication clear and the creative process transparent.",
    },
    {
      icon: Rocket,
      title: "Built for the future",
      description:
        "Our solutions focus on performance, flexibility, and the ability to grow with your business.",
    },
  ];

  const expertise = [
    "Brand Identity",
    "UI/UX Design",
    "Web Development",
    "Mobile Applications",
    "Digital Solutions",
    "AI & Innovation",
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
      className="relative overflow-hidden px-5 py-10 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-8xl">

        {/* INTRODUCTION */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-0">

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
            <motion.div variants={fadeUp}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3.5 py-2">
                <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#202020]">
                  Who We Are
                </span>
              </div>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="max-w-2xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-0.055em] text-[#202020] sm:text-5xl md:text-[3.5rem] lg:text-[3.8rem]"
            >
              More than a studio.
              <span className="mt-1 block text-[#8A8A8A]">
                We create impact.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-[15px] leading-8 text-[#625E5B] md:text-base"
            >
              At Amayra Studios, we believe every great idea deserves an
              exceptional digital experience. We bring together creativity,
              strategic thinking, and technology to build distinctive brands,
              engaging websites, and meaningful digital solutions that move
              businesses forward.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl text-[15px] leading-8 text-[#77716D] md:text-base"
            >
              From the first spark of an idea to the final digital experience,
              we turn your vision into something people remember. Our focus is
              not just on making things look good, but on creating experiences
              that make a difference.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap gap-3"
            >
              {[
                "Creativity",
                "Technology",
                "Innovation",
                "Collaboration",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#202020]/10 bg-white/70 px-4 py-2 text-xs font-medium text-[#625E5B]"
                >
                  {item}
                </span>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-9">
              <Link
                href="/about"
                className="group inline-flex items-center gap-5 rounded-full bg-[#202020] py-2 pl-7 pr-2 text-sm font-semibold text-white transition-all duration-500 hover:bg-[#F16B50]"
              >
                <span className="tracking-wide">More About Us</span>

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
            <div className="group relative overflow-hidden rounded-2xl bg-[#EAE5DF]">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0"
                alt="Creative team collaborating"
                className="h-[420px] w-full object-cover transition-transform duration-1000 group-hover:scale-105 sm:h-[520px] lg:h-[590px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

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

          </motion.div>
        </div>

      

      </div>
    </section>
  );
}