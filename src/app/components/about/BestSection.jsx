
"use client";
import Heading from "../Heading";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  Palette,
  Lightbulb,
  Code2,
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
      description: "Ideas backed by thoughtful strategy.",
    },
    {
      icon: Palette,
      title: "Unique Design",
      description: "Visual identities that stand out.",
    },
    {
      icon: Code2,
      title: "Smart Development",
      description: "Digital experiences built to perform.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden  px-5 py-10 md:px-12  "
    >
      <div className="mx-auto max-w-8xl">

{/* Creative Centered Heading */}
<motion.div
  initial="hidden"
  animate={isInView ? "visible" : "hidden"}
  variants={{
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  }}
  className="mx-auto mb-16 max-w-4xl text-center"
>
  <motion.span
    variants={fadeUp}
    className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F16B50]/20 bg-[#FCE3DC]/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F16B50]"
  >
    <Sparkles size={14} />
    Who We Are
  </motion.span>

  <motion.div variants={fadeUp} className="mt-2 ">
    <Heading
      headingText="We turn bold ideas into meaningful digital experiences."
      tag="h2"
      align="center"
    />
  </motion.div>

  <motion.p
    variants={fadeUp}
    className="mx-auto mt-4 max-w-2xl text-base text-[#77716D] md:text-lg"
  >
    A creative technology studio combining imagination,
    innovation, and expertise to help businesses move forward.
  </motion.p>
</motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >

            {/* Section Label */}
            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F16B50]/20 bg-[#FCE3DC]/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F16B50]"
            >
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

              <span className="text-xs font-semibold tracking-[0.2em] text-black">
                GET TO KNOW US
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="max-w-xl text-4xl font-semibold  py-2  text-[#202020] sm:text-5xl md:text-5xl"
            >
              More than a studio.

              <span className=" text-[#F16B50]">
                We create impact.
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className=" max-w-xl text-base  text-[#77716D]"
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
              className="mt-4 max-w-xl text-base leading-8 text-[#77716D]"
            >
              From the first spark of an idea to the final
              digital experience, we turn your vision into
              something people remember.
            </motion.p>

            {/* Features */}
            <motion.div
              variants={fadeUp}
              className="mt-9 grid gap-5 sm:grid-cols-3"
            >
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title}>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE3DC] text-[#F16B50]">
                      <Icon size={21} />
                    </div>

                    <h3 className="text-sm font-semibold text-[#202020]">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-[#77716D]">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeUp} className="mt-10">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#202020] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#F16B50]"
              >
                More About Us

                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={
              isInView
                ? { opacity: 1, x: 0 }
                : { opacity: 0, x: 50 }
            }
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >

            {/* Decorative Background */}
            {/* <div className="absolute -right-5 -top-5 h-full w-full rounded-[2rem] bg-[#d0c7c5] md:-right-7 md:-top-7" /> */}

            {/* Image */}
            <div className="relative max-h-[600px] overflow-hidden rounded-[2rem] shadow-xl ">

              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Creative team working on innovative digital experiences"
                fill
                // sizes="(max-width: 768px) 100vw, 50vw"
                className=" object-contain w-full h-full transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Image Caption */}
              {/* <div className="absolute bottom-7 left-7 right-7">
                <div className="flex items-center gap-2 text-white">
                  <Sparkles size={18} className="text-[#F16B50]" />

                  <span className="text-sm font-medium tracking-wide">
                    Creativity without limits.
                  </span>
                </div>

                <h3 className="mt-3 max-w-sm text-2xl font-semibold leading-tight text-white md:text-3xl">
                  Turning imagination into digital reality.
                </h3>
              </div> */}
            </div>

       

          </motion.div>

        </div>
      </div>
    </section>
  );
}
