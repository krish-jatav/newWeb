
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  Layers3,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Fresh ideas shaped around your business goals.",
  },
  {
    icon: Layers3,
    title: "Smart Technology",
    description: "Scalable digital solutions built for the future.",
  },
  {
    icon: Rocket,
    title: "Purposeful Execution",
    description: "Turning ambitious ideas into meaningful results.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function OurCompany() {
  return (
    <section className="relative overflow-hidden bg-[#F8F7F2]  px-10 py-10">

      <div className="mx-auto max-w-8xl">

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Decorative Background */}
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[50px] border-l-[3px] border-t-[3px] border-[#F16B50]" />

            <div className="group relative h-[420px] overflow-hidden rounded-[30px] sm:h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1609689221666-e2887a15206e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="Amayara Studios creative and technology team"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#202020]/50 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7">
                <span className="text-xs font-semibold tracking-[0.2em] text-white/75">
                  IDEAS INTO REALITY
                </span>
                <h3 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
                  Create. Innovate. Inspire.
                </h3>
              </div>
            </div>

         

            {/* Decorative Circle */}
            <div className="absolute -bottom-10 -left-8 -z-0 h-28 w-28 rounded-full bg-[#F16B50]/10 blur-2xl" />
          </motion.div>

          {/* Right: Content */}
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
            className="relative z-10"
          >
            {/* Eyebrow */}
            {/* <motion.div
              variants={fadeUp}
              className="mb-6 flex items-center gap-3"
            >
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

              <span className="text-xs font-bold tracking-[0.22em] text-[#77716D]">
                WHO WE ARE
              </span>

              <Sparkles size={15} className="text-[#F16B50]" />
            </motion.div> */}

            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              className="text-4xl font-semibold leading-[1.15] tracking-tight text-[#202020] sm:text-5xl md:text-[30px]"
            >
              More than a studio.
              <span className=" text-[#F16B50]">
                We create impact.
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="mt-7 text-sm leading-8 text-[#77716D] md:text-base"
            >
              Amayara Studios is a creative technology studio focused on
              turning ideas into meaningful digital experiences. We bring
              together strategy, creativity and technology to help
              businesses build their digital presence and move forward
              with confidence.

              From intelligent solutions and custom software to immersive
              experiences and digital products, we approach every project
              with curiosity, collaboration and a commitment to quality.
              
              From intelligent solutions and custom software to immersive
              experiences and digital products, we approach every project
              with curiosity, collaboration and a commitment to quality.

                  From intelligent solutions and custom software to immersive
              experiences and digital products, we approach every project
              with curiosity, collaboration and a commitment to quality.
              
            </motion.p>

       

            {/* Divider */}
            <motion.div
              variants={fadeUp}
              className=" h-px w-full bg-black/10"
            />

            {/* Features */}
            {/* <div className="space-y-5">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    variants={fadeUp}
                    className="group flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#F16B50] shadow-sm transition-all duration-300 group-hover:bg-[#F16B50] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[#202020] md:text-base">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#77716D]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div> */}

            {/* CTA */}
            <motion.div variants={fadeUp} className="mt-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#202020] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#F16B50]"
              >
                Let's Work Together

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
