
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Lightbulb,
  Layers3,
  Rocket,
  Sparkles,
  Check,
} from "lucide-react";



const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function OurCompany() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F8F7F2] px-10 py-10  ">
      {/* Background Details */}
      <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-[#F16B50]/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 left-0 -z-10 h-80 w-80 rounded-full bg-[#8873C9]/[0.05] blur-[100px]" />

      <div className="mx-auto w-full">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 ">

          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[800px] lg:mx-0"
          >
            {/* Decorative Frame */}

            <div className="group relative h-[360px] overflow-hidden rounded-[10px] sm:h-[460px] sm:rounded-[28px] lg:h-[540px]">
              <img
                src="https://images.unsplash.com/photo-1609689221666-e2887a15206e?q=80&w=1170&auto=format&fit=crop"
                alt="Creative team and digital workspace at Amayra Studios"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/60 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
                <div className="mb-4 flex items-center gap-2">
                  <span className="h-px w-8 bg-[#F16B50]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                    Ideas into reality
                  </span>
                </div>

                <h3 className="max-w-md text-3xl font-semibold leading-[1.1] tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
                  Create.
                  <br />
                  Innovate.
                  <span className="text-[#828080]"> Inspire.</span>
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">
                  Where creative thinking meets meaningful technology.
                </p>
              </div>

              {/* Image Corner Detail */}
              <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md">
                <Sparkles size={19} />
              </div>
            </div>

          
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.12 },
              },
            }}
            className="relative z-10 pt-3 sm:pt-5 lg:pt-0"
          >
            {/* Eyebrow */}
            <motion.div
              variants={fadeUp}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/60 px-3.5 py-2"
            >
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#202020]">
                Who We Are
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="text-5xl font-semibold leading-[1.04] tracking-[-0.065em] text-[#202020]"
            >
              More than a studio.
              <span className="mt-1 block text-[#8e8887]">
                We create impact.
              </span>
            </motion.h2>

            {/* Description */}
            <motion.div
              variants={fadeUp}
              className="mt-6 space-y-4 text-sm leading-7 text-[#77716D] sm:mt-7 sm:text-base sm:leading-8"
            >
              <p>
                Amayra Studios is a creative technology studio focused on
                turning ideas into meaningful digital experiences. We bring
                together strategy, creativity and technology to help businesses
                build their digital presence and move forward with confidence.
              </p>

              <p>
                From intelligent solutions and custom software to immersive
                experiences and digital products, we approach every project
                with curiosity, collaboration and a commitment to quality.
              </p>
            </motion.div>

            {/* Divider */}
            <motion.div
              variants={fadeUp}
              className="my-7 h-px w-full bg-black/10 sm:my-8"
            />


            {/* CTA */}
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 rounded-full bg-[#202020] py-2 pl-6 pr-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#F16B50]"
              >
                Let's Work Together

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              <span className="text-xs text-[#77716D]">
                Let's build something meaningful.
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
