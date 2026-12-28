
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Target,
  Eye,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import Heading from "./Heading";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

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

const OurMission = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F2] px-5 ">

      <div className="mx-auto max-w-8xl">

        {/* Section Heading */}
       {/* Section Heading */}
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp}
  className="mx-auto mb-10 max-w-3xl text-center"
>
  {/* Eyebrow */}
  <div className="mb-5 flex items-center justify-center gap-3">
    <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

    <span className="text-xs font-bold tracking-[0.22em] text-[#77716D]">
      WHAT DRIVES US
    </span>

    <Sparkles size={16} className="text-[#F16B50]" />
  </div>

  {/* Reusable Heading */}
  <Heading
    headingText="Purpose behind every possibility."
    tag="h2"
    align="center"
  />

  {/* Description */}
  <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
    Our mission and vision shape the way we think, create and
    innovate. They guide us towards building meaningful
    experiences and lasting digital impact.
  </p>
</motion.div>

        {/* Mission Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="mb-8 grid overflow-hidden    lg:grid-cols-2"
        >
          {/* Mission Image */}
          <div className="group rounded-2xl relative min-h-[300px] overflow-hidden lg:min-h-[490px]">
            <img
              src="https://cdn.pixabay.com/photo/2021/02/09/12/35/woman-5998400_1280.jpg"
              alt="Amayara Studios mission"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 flex items-center gap-3 rounded-2xl bg-white/90 px-5 py-3 backdrop-blur-md">
              <Target size={22} className="text-[#F16B50]" />
              <span className="text-sm font-semibold text-[#202020]">
                Our Purpose
              </span>
            </div>
          </div>

          {/* Mission Content */}
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F9E5DF] text-[#F16B50]">
                <Target size={24} />
              </div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#F16B50]">
                OUR MISSION
              </span>
            </div>

            <h3 className="text-3xl font-semibold leading-tight text-[#202020] md:text-4xl">
              Turning bold ideas into
              <span className="text-[#F16B50]"> meaningful experiences.</span>
            </h3>

            <p className="mt-6 text-sm leading-8 text-[#77716D] md:text-base">
              Our mission is to empower businesses through creative
              thinking, innovative technology and purposeful digital
              solutions. We bring ideas to life by combining design,
              strategy and development to create experiences that
              solve real challenges and make a lasting difference.
            </p>

            <div className="mt-7 space-y-4">
              {missionPoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#F16B50]"
                  />
                  <span className="text-sm font-medium text-[#494541]">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Vision Card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          className="grid overflow-hidden  lg:grid-cols-2"
        >
          {/* Vision Content */}
          <div className="order-2 flex flex-col justify-center p-7 sm:p-10 lg:order-1 lg:p-14">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAE5F7] text-[#8873C9]">
                <Eye size={24} />
              </div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#8873C9]">
                OUR VISION
              </span>
            </div>

            <h3 className="text-3xl font-semibold leading-tight text-[#202020] md:text-4xl">
              Shaping a future
              <span className="text-[#8873C9]"> without limits.</span>
            </h3>

            <p className="mt-6 text-sm leading-8 text-[#77716D] md:text-base">
              Our vision is to become a trusted creative and technology
              partner for businesses worldwide. We aspire to shape a
              future where innovation makes technology more accessible,
              digital experiences more meaningful and businesses more
              successful.
            </p>

            <div className="mt-7 space-y-4">
              {visionPoints.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#8873C9]"
                  />
                  <span className="text-sm font-medium text-[#494541]">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vision Image */}
          <div className="group relative rounded-2xl order-1 min-h-[300px] overflow-hidden lg:order-2 lg:min-h-[490px]">
            <img
              src="https://cdn.pixabay.com/photo/2016/11/29/12/16/fun-1869422_1280.jpg"
              alt="Amayara Studios vision"
              loading="lazy"
              className="absolute inset-0 rou h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 flex items-center gap-3 rounded-2xl bg-white/90 px-5 py-3 backdrop-blur-md">
              <Sparkles size={22} className="text-[#8873C9]" />
              <span className="text-sm font-semibold text-[#202020]">
                Our Future
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Statement */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 text-center"
        >
          <p className="text-sm font-medium text-[#77716D] md:text-base">
            Driven by purpose. Powered by innovation.
            <span className="text-[#F16B50]">
              {" "}Focused on what&apos;s next.
            </span>
          </p>
        </motion.div> */}

      </div>
    </section>
  );
};

export default OurMission;
