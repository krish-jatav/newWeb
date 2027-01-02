
"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  BrainCircuit,
  Layers3,
  Rocket,
  Handshake,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import Heading from "../Heading";

const featuresOverview = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Creative Thinking",
    description:
      "We turn fresh ideas into meaningful digital experiences that make your brand stand out.",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Smart Technology",
    description:
      "We use modern technologies and intelligent solutions to solve real business challenges.",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Tailored Solutions",
    description:
      "Every business is different. We create flexible solutions aligned with your unique goals.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Future-Ready Approach",
    description:
      "We build scalable digital products designed to grow and adapt with your business.",
  },
  {
    icon: Handshake,
    number: "05",
    title: "Collaborative Partnership",
    description:
      "We believe in transparent communication, teamwork, and building lasting relationships.",
  },
  {
    icon: ShieldCheck,
    number: "06",
    title: "Quality & Reliability",
    description:
      "From the first idea to final delivery, we focus on quality, detail, and dependable results.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhyChooseSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F2] md:px-10 px-5 py-10">
      <div className="relative z-10 mx-auto max-w-8xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-2">
            <Sparkles size={14} className="text-[#202020]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#77716D] sm:text-xs">
              The Amayra Difference
            </span>
          </div>

          <Heading
            headingText="Why partner with Amayra Studios?"
            tag="h2"
            align="center"
          />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77716D] sm:mt-6 sm:text-base sm:leading-8">
            We bring creativity, technology, and strategic thinking
            together to transform ambitious ideas into digital
            experiences that create lasting impact.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {featuresOverview.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.number}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-6 transition-all duration-500 hover:border-black/20 hover:shadow-[0_18px_50px_rgba(0,0,0,0.06)] sm:min-h-[290px] sm:rounded-[24px] sm:p-7 md:p-8"
              >
                {/* Top Row */}
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-black/[0.07] bg-[#F8F7F2] transition-all duration-500 group-hover:bg-[#202020]">
                    <Icon
                      size={25}
                      strokeWidth={1.6}
                      className="text-[#202020] transition-colors duration-500 group-hover:text-white"
                    />
                  </div>

                  <span className="text-xs font-semibold tracking-[0.16em] text-[#B9B5AF] transition-colors duration-300 group-hover:text-[#202020]">
                    / {feature.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-auto pr-5">
                  <h3 className="mb-3 text-lg font-semibold tracking-[-0.035em] text-[#202020] sm:text-xl">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#77716D]">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#202020] transition-all duration-500 group-hover:w-full" />

                {/* Arrow */}
                {/* <div className="absolute bottom-7 right-7 flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.07] text-[#A09B94] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-[#202020] group-hover:bg-[#202020] group-hover:text-white">
                  <ArrowUpRight size={17} />
                </div> */}
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
