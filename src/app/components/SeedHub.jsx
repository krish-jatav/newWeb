
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Target,
  Lightbulb,
  Users,
  Sparkles,
} from "lucide-react";

const values = [
  {
    id: "01",
    title: "Purposeful Execution",
    subtitle: "FOCUS & PRODUCTIVITY",
    description:
      "We turn ambitious ideas into meaningful digital experiences through clear strategy, thoughtful execution and efficient workflows. Every detail is focused on delivering measurable value.",
    icon: Target,
    color: "#F16B50",
    bg: "#F9E5DF",
  },
  {
    id: "02",
    title: "Innovation Without Limits",
    subtitle: "SPARK INNOVATION",
    description:
      "We embrace emerging technologies, creative thinking and intelligent solutions to help businesses solve complex challenges and build what's next.",
    icon: Lightbulb,
    color: "#8B78C8",
    bg: "#EAE6F5",
  },
  {
    id: "03",
    title: "Growing Together",
    subtitle: "SUPPORTIVE PARTNERSHIP",
    description:
      "Great digital products are built through collaboration. We work closely with our clients, understand their goals and turn shared visions into lasting success.",
    icon: Users,
    color: "#478B70",
    bg: "#E2EEE7",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function ValueCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="group relative flex min-h-[80px] flex-col overflow-hidden rounded-[28px] border border-black/[0.05] bg-white p-5 shadow-[0_5px_30px_rgba(0,0,0,0.025)] transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] "
    >
      {/* Decorative background */}
      <div
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 transition-transform duration-700 group-hover:scale-150"
        style={{ backgroundColor: item.bg }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
          style={{
            backgroundColor: item.bg,
            color: item.color,
          }}
        >
          <Icon size={27} strokeWidth={1.7} />
        </div>

        <span className="text-sm font-semibold tracking-widest text-black/25">
          /{item.id}
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-5 flex-1">
        <span
          className="text-[10px] font-bold tracking-[0.18em]"
          style={{ color: item.color }}
        >
          {item.subtitle}
        </span>

        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#202020] transition-colors duration-300 group-hover:text-[#F16B50] md:text-[28px]">
          {item.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[#77716D]">
          {item.description}
        </p>
      </div>

      {/* Bottom accent */}
      <div className="relative z-10 mt-3 flex items-center justify-between border-t border-black/[0.08] pt-5">
        <span className="text-xs font-semibold text-[#202020]">
          Our Approach
        </span>

        <div
          className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#202020] group-hover:text-white"
          style={{
            backgroundColor: item.bg,
            color: item.color,
          }}
        >
          <ArrowUpRight size={19} />
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden  px-5 py-24 md:px-12 md:py-10">

      {/* Background decoration */}
      <motion.div
        className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#F16B50]/[0.07] blur-3xl"
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -50, 40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 mx-auto max-w-8xl">

        {/* Section heading */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

              <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
                WHY AMAYARA STUDIOS
              </span>

              <Sparkles size={16} className="text-[#F16B50]" />
            </div>

            <h2 className="text-4xl  font-semibold leading-[1.12] tracking-[-0.04em] text-[#202020] sm:text-5xl md:text-6xl lg:text-[50px]">
              More than technology.
              <span className="block text-[#F16B50]">
                A creative mindset.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-md pb-2"
          >
            <p className="text-sm leading-8 text-[#77716D] md:text-base">
              We combine creativity, technology and collaboration
              to create intelligent digital experiences that move
              businesses forward.
            </p>
          </motion.div>
        </div>

        {/* Value cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {values.map((item, index) => (
            <ValueCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>

        {/* Bottom statement */}
        {/* <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[28px] bg-[#202020] p-8 md:flex-row md:items-center md:p-12"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.18em] text-[#F16B50]">
              OUR PROMISE
            </span>

            <h3 className="mt-3 max-w-2xl text-2xl font-semibold leading-snug text-white md:text-3xl">
              Creative thinking. Intelligent technology. Real impact.
            </h3>
          </div>

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F16B50] text-white">
            <Sparkles size={25} />
          </div>
        </motion.div> */}

      </div>
    </section>
  );
}
