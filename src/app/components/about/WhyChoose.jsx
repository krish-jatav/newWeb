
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
    color: "#F5DDD5",
    accent: "#E66D53",
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "Smart Technology",
    description:
      "We use modern technologies and intelligent solutions to solve real business challenges.",
    color: "#EAE5F7",
    accent: "#8873C9",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Tailored Solutions",
    description:
      "Every business is different. We create flexible solutions aligned with your unique goals.",
    color: "#DCECE3",
    accent: "#478B70",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Future-Ready Approach",
    description:
      "We build scalable digital products designed to grow and adapt with your business.",
    color: "#F5E9CE",
    accent: "#BB863A",
  },
  {
    icon: Handshake,
    number: "05",
    title: "Collaborative Partnership",
    description:
      "We believe in transparent communication, teamwork, and building lasting relationships.",
    color: "#DFEAF5",
    accent: "#5686B7",
  },
  {
    icon: ShieldCheck,
    number: "06",
    title: "Quality & Reliability",
    description:
      "From the first idea to final delivery, we focus on quality, detail, and dependable results.",
    color: "#F1DFE9",
    accent: "#B66B91",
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
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function WhyChooseSection() {
  return (
    <section className="bg-[#F8F7F2] px-5  md:px-10 ">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
       {/* Section Heading */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="mx-auto mb-14 max-w-3xl text-center"
>
  {/* Eyebrow */}
  <div className="mb-5 flex items-center justify-center gap-3">
    <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

    <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
      THE AMAYARA DIFFERENCE
    </span>

    <Sparkles size={16} className="text-[#F16B50]" />
  </div>

  {/* Reusable Heading */}
  <Heading
    headingText="Why partner with Amayara Studios?"
    tag="h2"
    align="center"
  />

  {/* Description */}
  <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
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
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {featuresOverview.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.number}
                variants={cardVariants}
                whileHover={{ y: -7 }}
                className="group relative flex min-h-[290px] flex-col overflow-hidden rounded-[24px] border border-black/[0.04] bg-white p-7 transition-shadow duration-300 hover:shadow-xl hover:shadow-black/[0.05] md:p-8"
              >
                {/* Number */}
                <span className="absolute right-7 top-7 text-sm font-semibold tracking-wider text-[#C7C3BD]">
                  {feature.number}
                </span>

                {/* Icon */}
                <div
                  className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105"
                  style={{ backgroundColor: feature.color }}
                >
                  <Icon
                    size={29}
                    strokeWidth={1.7}
                    style={{ color: feature.accent }}
                  />
                </div>

                {/* Content */}
                <div className="mt-auto">
                  <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#202020]">
                    {feature.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#77716D]">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div
                  className="absolute bottom-0 left-7 h-[3px] w-0 rounded-full transition-all duration-500 group-hover:w-16"
                  style={{ backgroundColor: feature.accent }}
                />

                <ArrowUpRight
                  size={19}
                  className="absolute bottom-7 right-7 text-[#B9B5AF] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F16B50]"
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
