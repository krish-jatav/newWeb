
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
  Plus,
  Minus,
} from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Talk",
    icon: MessageCircle,
    heading: "We reply within 12 hours",
    description:
      "Tell us what you need. On a 30 minute call, you speak with the people who would do the work.",
    benefit: "Our advice on what you need",
  },
  {
    id: "02",
    title: "Quote",
    icon: FileText,
    heading: "Clear pricing. No surprises.",
    description:
      "We provide a transparent quotation with clear pricing, scope and timelines.",
    benefit: "Transparent pricing with no surprises",
  },
  {
    id: "03",
    title: "Plan",
    icon: Map,
    heading: "A roadmap for success.",
    description:
      "We create a project roadmap, define milestones and plan every stage of development.",
    benefit: "A structured plan for your project",
  },
  {
    id: "04",
    title: "Build",
    icon: Code2,
    heading: "Ideas become reality.",
    description:
      "Our team brings your ideas to life with thoughtful design and quality development.",
    benefit: "A solution built around your needs",
  },
  {
    id: "05",
    title: "Launch",
    icon: Rocket,
    heading: "Ready for the real world.",
    description:
      "We test, refine and launch your project, making sure everything works smoothly.",
    benefit: "Your project goes live with confidence",
  },
  {
    id: "06",
    title: "Support",
    icon: Headset,
    heading: "We're here for the long run.",
    description:
      "We can look after it and keep improving it. We agree on the work and the cost with you first.",
    benefit: "People to call who already know your project",
  },
];

const easing = [0.22, 1, 0.36, 1];

export default function HowWeWork() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="overflow-hidden bg-white px-4 py-10 sm:px-6  lg:px-10 xl:px-16">
      <div className="mx-auto max-w-[1600px]">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easing }}
          className="mb-10 flex flex-col gap-4 sm:mb-12 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F16B50]">
              Our Process
            </p>

            <h2 className="text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.065em] text-[#171717]">
              How we work
              <span className="block text-[#A09B95]">with you.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#77716D] sm:text-base sm:leading-8 lg:pb-2">
            From the first conversation to the final launch, we make every
            step simple, transparent and focused on bringing your ideas to life.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="flex flex-col gap-2.5 lg:h-[448px] lg:flex-row lg:gap-3">

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeIndex === index;

            return (
              <motion.article
                key={step.id}
                layout
                initial={false}
                animate={{
                  flexGrow: isActive ? 5 : 1,
                  flexShrink: 1,
                  flexBasis: 0,
                  backgroundColor: isActive ? "#111111" : "#F7F7F7",
                }}
                transition={{
                  flexGrow: {
                    duration: 0.75,
                    ease: easing,
                  },
                  backgroundColor: {
                    duration: 0.35,
                    ease: easing,
                  },
                  layout: {
                    duration: 0.65,
                    ease: easing,
                  },
                }}
                onMouseEnter={() => {
                  if (window.innerWidth >= 1024) {
                    setActiveIndex(index);
                  }
                }}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                className={`group relative min-w-0 cursor-pointer overflow-hidden rounded-xl border border-transparent outline-none focus-visible:ring-2 focus-visible:ring-[#F16B50] ${
                  isActive
                    ? "min-h-[356px] sm:min-h-[360px] lg:min-h-0"
                    : "min-h-[82px] sm:min-h-[86px] lg:min-h-0"
                }`}
              >

                {/* Number */}
                <div
                  className={`absolute left-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors duration-300 sm:left-6 sm:top-6 sm:h-11 sm:w-11 ${
                    isActive
                      ? "bg-[#F16B50] text-[#111111]"
                      : "border border-black/15 text-black"
                  }`}
                >
                  {Number(step.id)}
                </div>

                {/* MOBILE HEADER */}
                <div className="relative z-10 flex min-h-[82px] items-center gap-3 px-5 pl-[68px] sm:min-h-[86px] sm:pl-[76px] lg:hidden">
                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    className={isActive ? "text-[#F16B50]" : "text-black"}
                  />

                  <span
                    className={`text-lg font-semibold tracking-tight ${
                      isActive ? "text-white" : "text-black"
                    }`}
                  >
                    {step.title}
                  </span>

                  <span
                    className={`ml-auto ${
                      isActive ? "text-white" : "text-black"
                    }`}
                  >
                    {isActive ? <Minus size={21} /> : <Plus size={21} />}
                  </span>
                </div>

                {/* MOBILE EXPANDED CONTENT */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.35, ease: easing }}
                      className="relative z-10 px-5 pb-6 pt-2 sm:px-6 lg:hidden"
                    >
                      <h3 className="mb-3 text-[23px] font-semibold leading-tight tracking-[-0.04em] text-white sm:text-2xl">
                        {step.heading}
                      </h3>

                      <p className="text-[15px] leading-[1.65] text-white/60">
                        {step.description}
                      </p>

                      <div className="mt-6 border-t border-white/15 pt-5">
                        <p className="mb-1 text-sm text-white/50">
                          You get
                        </p>

                        <p className="text-lg font-semibold leading-snug text-white">
                          {step.benefit}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* DESKTOP ACTIVE CONTENT */}
                <div
                  className={`absolute inset-0 hidden lg:block ${
                    isActive ? "" : "pointer-events-none"
                  }`}
                >
                  {isActive && (
                    <>
                      {/* Heading and description */}
                      <motion.div
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.12,
                          ease: easing,
                        }}
                        className="absolute left-[34%] right-6 top-9 max-w-[490px] xl:left-[34%] xl:right-8"
                      >
                        <h3 className="mb-4 text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-tight tracking-[-0.04em] text-white">
                          {step.heading}
                        </h3>

                        <p className="max-w-lg text-base leading-[1.65] text-white/65">
                          {step.description}
                        </p>
                      </motion.div>

                      {/* Bottom left title */}
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.15,
                          ease: easing,
                        }}
                        className="absolute bottom-9 left-7"
                      >
                        <Icon
                          size={39}
                          strokeWidth={1.8}
                          className="mb-7 text-[#F16B50]"
                        />

                        <h3 className="text-[38px] font-semibold leading-none tracking-[-0.05em] text-white">
                          {step.title}
                        </h3>
                      </motion.div>

                      {/* Bottom right benefit */}
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.2,
                          ease: easing,
                        }}
                        className="absolute bottom-8 left-[34%] right-8 border-t border-white/20 pt-5"
                      >
                        <p className="mb-2 text-sm text-white/55">
                          You get
                        </p>

                        <p className="text-lg font-semibold tracking-tight text-white">
                          {step.benefit}
                        </p>
                      </motion.div>
                    </>
                  )}
                </div>

                {/* DESKTOP INACTIVE CONTENT */}
                {!isActive && (
                  <motion.div
                    initial={false}
                    animate={{ opacity: 1 }}
                    className="absolute bottom-8 left-6 right-4 hidden flex-col items-start lg:flex"
                  >
                    <Icon
                      size={29}
                      strokeWidth={1.8}
                      className="mb-5 text-[#171717] transition-transform duration-300 group-hover:-translate-y-1"
                    />

                    <h3 className="whitespace-nowrap text-xl font-medium tracking-tight text-[#171717]">
                      {step.title}
                    </h3>
                  </motion.div>
                )}

              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-7 flex flex-col gap-2 border-t border-black/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-[#77716D] sm:text-sm">
            Clear communication. Thoughtful execution. Real results.
          </p>

          <p className="text-xs font-semibold tracking-wide text-[#F16B50] sm:text-sm">
            Your vision, our process.
          </p>
        </div>
      </div>
    </section>
  );
}
