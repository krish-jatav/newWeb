"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  FileText,
  Map,
  Code2,
  Rocket,
  Headset,
  ArrowUpRight,
} from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Talk",
    icon: MessageCircle,
    description:
      "We start by understanding your business, your goals and what you want to achieve.",
    benefit: "A clear understanding of your requirements",
  },
  {
    id: "02",
    title: "Quote",
    icon: FileText,
    description:
      "We provide a transparent quotation with clear pricing, scope and timelines.",
    benefit: "Transparent pricing with no surprises",
  },
  {
    id: "03",
    title: "Plan",
    icon: Map,
    description:
      "We create a project roadmap, define milestones and plan every stage of development.",
    benefit: "A structured plan for your project",
  },
  {
    id: "04",
    title: "Build",
    icon: Code2,
    description:
      "Our team brings your ideas to life with thoughtful design and quality development.",
    benefit: "A solution built around your needs",
  },
  {
    id: "05",
    title: "Launch",
    icon: Rocket,
    description:
      "We test, refine and launch your project, making sure everything works smoothly.",
    benefit: "Your project goes live with confidence",
  },
  {
    id: "06",
    title: "After launch",
    icon: Headset,
    description:
      "We can look after it and keep improving it. We agree on the work and the cost with you first.",
    benefit: "People to call who already know your project",
  },
];

const easing = [0.22, 1, 0.36, 1];

export default function HowWeWork() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="overflow-hidden bg-[#F8F7F2] px-5 py-10 md:px-12  lg:px-20">
      <div className="mx-auto max-w-8xl">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easing }}
          className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F16B50]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#202020]">
                OUR PROCESS
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#202020] sm:text-5xl md:text-6xl">
              How we work
              <span className="block text-[#5b5b5b]">
                with you.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#77716D] md:text-base md:leading-8">
            From the first conversation to the final launch,
            we keep the process clear, collaborative and focused
            on bringing your ideas to life.
          </p>
        </motion.div>

        {/* Process Cards */}
        <div className="flex w-full flex-col gap-3 lg:h-[290px] lg:flex-row">

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeIndex === index;

            return (
              <motion.article
                key={step.id}
                layout
                initial={false}
                animate={{
                  flex: isActive ? 4.5 : 1,
                  backgroundColor: isActive ? "#171717" : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "#202020",
                }}
                transition={{
                  flex: { duration: 0.7, ease: easing },
                  backgroundColor: { duration: 0.35 },
                  layout: { duration: 0.7, ease: easing },
                }}
                onMouseEnter={() => {
                  if (window.innerWidth >= 1024) {
                    setActiveIndex(index);
                  }
                }}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                className={`group relative min-w-0 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-black/[0.05] p-5 outline-none transition-shadow duration-300 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-[#F16B50] md:p-6 ${
                  isActive
                    ? "h-[340px] lg:h-auto"
                    : "h-[85px] lg:h-auto"
                }`}
              >

                {/* Top Number */}
                <div
                  className={`absolute left-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full text-xs font-semibold transition-all duration-500 md:left-6 md:top-6 ${
                    isActive
                      ? "bg-[#343333] text-white"
                      : "border border-black/10  bg-[#F8F7F2] text-[#202020]"
                  }`}
                >
                  {step.id}
                </div>

                {/* Collapsed Content */}
                <motion.div
                  animate={{
                    opacity: isActive ? 0 : 1,
                    x: isActive ? -12 : 0,
                  }}
                  transition={{ duration: 0.25 }}
                  className={`absolute bottom-5 left-5 flex items-center gap-3 md:bottom-6 md:left-6 lg:flex-col lg:items-start lg:gap-5 ${
                    isActive ? "pointer-events-none" : ""
                  }`}
                >
                  <Icon size={23} strokeWidth={1.7} />

                  <h3 className="whitespace-nowrap text-base font-semibold tracking-tight md:text-lg">
                    {step.title}
                  </h3>
                </motion.div>

                {/* Expanded Content */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key={step.id}
                      initial={{
                        opacity: 0,
                        x: 20,
                        filter: "blur(5px)",
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                        filter: "blur(0px)",
                      }}
                      exit={{
                        opacity: 0,
                        x: -10,
                        filter: "blur(3px)",
                      }}
                      transition={{
                        duration: 0.4,
                        ease: easing,
                        delay: 0.12,
                      }}
                      className="absolute inset-5 flex flex-col justify-between md:inset-6"
                    >

                      {/* Main Content */}
                      <div className="pl-12 pt-1 md:pl-14">
                        <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7a7676]">
                          STEP {step.id}
                        </span>

                        <h3 className="mb-3 text-2xl font-semibold tracking-[-0.035em] text-white md:text-3xl">
                          {step.title}
                        </h3>

                        <p className="max-w-md text-sm leading-7 text-white/55 md:text-base">
                          {step.description}
                        </p>
                      </div>

                      {/* Bottom Content */}
                      <div className="flex flex-col gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">

                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F16B50]/15 text-[#ffffff]">
                            <Icon size={23} strokeWidth={1.7} />
                          </div>

                          <div>
                            <span className="mb-1 block text-[10px] uppercase tracking-[0.16em] text-white/40">
                              Our focus
                            </span>
                            <p className="text-sm font-semibold text-white">
                              {step.title}
                            </p>
                          </div>
                        </div>

                        <div className="max-w-[220px]">
                        

                          <p className="text-sm font-medium leading-6 text-white/90">
                            {step.benefit}
                          </p>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Right Arrow */}
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.7,
                  }}
                  className="absolute right-6 top-6 text-white/40"
                >
                  <ArrowUpRight size={20} />
                </motion.div>

              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-7 flex flex-col gap-2 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-xs font-medium tracking-wide text-[#77716D] md:text-sm">
            Clear communication. Thoughtful execution. Real results.
          </p>

          <span className="text-xs font-semibold tracking-wide text-[#F16B50] md:text-sm">
            Your vision, our process.
          </span>
        </motion.div>

      </div>
    </section>
  );
}