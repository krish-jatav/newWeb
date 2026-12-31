
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Target,
  Eye,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import Heading from "./Heading";

const missionPoints = [
  "Create meaningful digital experiences",
  "Combine creativity with smart technology",
  "Deliver solutions that create real impact",
];

const visionPoints = [
  "Become a trusted digital innovation partner",
  "Inspire businesses through creative thinking",
  "Build a smarter and more connected future",
];

const easing = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easing },
  },
};

const points = (items, color) =>
  items.map((point) => (
    <motion.li
      key={point}
      variants={fadeUp}
      className="flex items-start gap-3"
    >
      <CheckCircle2
        size={19}
        className={`mt-0.5 shrink-0 ${color}`}
      />
      <span className="text-sm font-medium leading-6 text-[#494541] sm:text-[15px]">
        {point}
      </span>
    </motion.li>
  ));

function ImagePanel({ src, alt, label, icon: Icon }) {
  return (
    <div className="group relative min-h-[300px] overflow-hidden rounded-[24px] bg-[#E8E5DF] sm:min-h-[390px] lg:min-h-[520px]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 sm:bottom-7 sm:left-7 sm:right-7">
        <div className="flex items-center gap-3 rounded-full border border-white/20 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-xl sm:px-5">
          <Icon size={19} className="shrink-0 text-[#202020]" />
          <span className="text-xs font-semibold tracking-wide text-[#202020] sm:text-sm">
            {label}
          </span>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md">
          <ArrowUpRight size={19} />
        </div>
      </div>
    </div>
  );
}

function ContentPanel({
  label,
  title,
  accent,
  description,
  items,
  icon: Icon,
  color,
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.11 } },
      }}
      className="flex flex-col justify-center py-8 sm:px-5 sm:py-10 lg:px-12 lg:py-12 xl:px-16"
    >
      <motion.div
        variants={fadeUp}
        className="mb-6 flex items-center gap-3"
      >
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color.iconBg} ${color.iconText}`}>
          <Icon size={21} strokeWidth={1.7} />
        </div>

        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#77716D] sm:text-xs">
          {label}
        </span>
      </motion.div>

      <motion.h3
        variants={fadeUp}
        className="max-w-xl text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-[#202020]"
      >
        {title}
        <span className="block text-[#88847F]">{accent}</span>
      </motion.h3>

      <motion.p
        variants={fadeUp}
        className="mt-5 max-w-xl text-sm leading-7 text-[#77716D] sm:mt-6 sm:text-[15px] sm:leading-8"
      >
        {description}
      </motion.p>

      <motion.div
        variants={fadeUp}
        className="my-6 h-px w-full bg-black/10 sm:my-8"
      />

      <ul className="space-y-4">
        {points(items, color.check)}
      </ul>
    </motion.div>
  );
}

const OurMission = () => {
  return (
    <section className="relative isolate overflow-hidden  px-10 py-10">
      {/* Subtle background detail */}
      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-96 w-96 rounded-full bg-[#F16B50]/[0.06] blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-96 w-96 rounded-full bg-black/[0.035] blur-[110px]" />

      <div className="mx-auto w-full ">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#000000]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#77716D] sm:text-xs">
              What Drives Us
            </span>
            <Sparkles size={15} className="text-[#000000]" />
          </div>

          <Heading
            headingText="Purpose behind every possibility."
            tag="h2"
            align="center"
          />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77716D] sm:text-base sm:leading-8">
            Our mission and vision shape the way we think, create and
            innovate. They guide us towards building meaningful
            experiences and lasting digital impact.
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: easing }}
          className="mb-8 grid overflow-hidden rounded-[26px]   lg:grid-cols-2"
        >
          <ImagePanel
            src="https://cdn.pixabay.com/photo/2021/02/09/12/35/woman-5998400_1280.jpg"
            alt="Amayra Studios mission"
            label="Our Purpose"
            icon={Target}
          />

          <ContentPanel
            label="Our Mission"
            title="Turning bold ideas into"
            accent="meaningful experiences."
            icon={Target}
            description="Our mission is to empower businesses through creative thinking, innovative technology and purposeful digital solutions. We bring ideas to life by combining design, strategy and development to create experiences that solve real challenges and make a lasting difference."
            items={missionPoints}
            color={{
              iconBg: "bg-[#000]/0",
              iconText: "text-[#000]",
              check: "text-[#000]",
            }}
          />
        </motion.div>

        {/* Vision */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8, ease: easing }}
          className="grid overflow-hidden rounded-[26px]  lg:grid-cols-2"
        >
          <div className="order-2 lg:order-1">
            <ContentPanel
              label="Our Vision"
              title="Shaping a future"
              accent="without limits."
              icon={Eye}
              description="Our vision is to become a trusted creative and technology partner for businesses worldwide. We aspire to shape a future where innovation makes technology more accessible, digital experiences more meaningful and businesses more successful."
              items={visionPoints}
              color={{
                iconBg: "bg-[#202020]/[0.06]",
                iconText: "text-[#202020]",
                check: "text-[#202020]",
              }}
            />
          </div>

          <div className="order-1 lg:order-2">
            <ImagePanel
              src="https://cdn.pixabay.com/photo/2016/11/29/12/16/fun-1869422_1280.jpg"
              alt="Amayra Studios vision"
              label="Our Future"
              icon={Sparkles}
            />
          </div>
        </motion.div>

     
      </div>
    </section>
  );
};

export default OurMission;
