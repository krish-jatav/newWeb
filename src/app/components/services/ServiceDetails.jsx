
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Workflow,
  Database,
  Sparkles,
  Cpu,
  Check,
  Lightbulb,
  Code2,
  MoveUpRight,
} from "lucide-react";



const benefits = [
  "Improve business productivity and efficiency",
  "Build scalable digital experiences",
  "Simplify complex business operations",
  "Enhance customer experiences",
  "Create smarter business solutions",
  "Support long-term business growth",
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, goals, challenges, and project requirements.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We plan the right solution, technology, architecture, and development roadmap.",
  },
  {
    number: "03",
    title: "Design & Develop",
    description:
      "We transform your ideas into functional, engaging digital experiences.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test, optimize, and deploy your solution with attention to quality.",
  },
  {
    number: "05",
    title: "Optimize",
    description:
      "We provide ongoing improvements to keep your solution reliable and effective.",
  },
];

const technologies = [
  "React.js",
  "Next.js",
  "Node.js",
  "Python",
  "JavaScript",
  "MongoDB",
  "PostgreSQL",
  "Cloud Solutions",
];

const icons = [Bot, BrainCircuit, Workflow, Database, Cpu, Code2];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};



function ServiceImage({ src, alt, className }) {
  const fallback = "/fallback.jpg";

  const [imageSrc, setImageSrc] = useState(src || fallback);

  useEffect(() => {
    setImageSrc(src || fallback);
  }, [src]);

  return (
    <img
      src={imageSrc}
      alt={alt || "Amayra Studios"}
      className={className}
      onError={() => {
        if (imageSrc !== fallback) {
          setImageSrc(fallback);
        }
      }}
    />
  );
}


export default function ServiceDetails({ service }) {
  if (!service) return null;

  const features = service.features || [];

  const serviceTechnologies =
    service.technologies?.length > 0
      ? service.technologies
      : technologies;

  const serviceBenefits =
    service.benefits?.length > 0
      ? service.benefits
      : benefits;

  const serviceProcess =
    service.process?.length > 0
      ? service.process
      : process;

  const description = service.intro || service.description;

  return (
    <main className="overflow-hidden bg-[#F8F7F2] text-[#202020]">

      {/* ================= HERO ================= */}

     
<section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#111]">

  {/* Background Image */}
<ServiceImage
  src={service.image}
  alt={service.title}
  className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
/>

  {/* Cinematic Overlays */}
  <div className="absolute inset-0 bg-black/55" />
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85" />

  {/* Subtle White Glow */}
  <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.06] blur-[130px]" />

  {/* Decorative Borders */}
  <div className="absolute inset-x-6 top-8 hidden border-t border-white/15 sm:block lg:inset-x-16" />
  <div className="absolute inset-x-6 bottom-8 hidden border-t border-white/15 sm:block lg:inset-x-16" />

  {/* Hero Content */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-28 text-center sm:px-8"
  >

    {/* Eyebrow */}
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="mb-8 flex items-center gap-3"
    >
      <span className="h-px w-8 bg-white/70" />

      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/65 sm:text-xs">
        Amayra Studios — Our Expertise
      </span>

      <span className="h-px w-8 bg-white/70" />
    </motion.div>

    {/* Main Heading */}
    <h1 className="max-w-4xl text-2xl font-semibold leading-[1.12] tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-5xl">
      {service.heroTitle || service.title}

      <span className="mt-3 block text-white/45">
        {service.heroAccent || "Transforming possibilities."}
      </span>
    </h1>

    {/* Description */}
    <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
      {service.subtitle || service.description}
    </p>



    {/* Bottom Caption */}
    <div className="mt-16 flex flex-wrap items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/40 sm:text-[10px]">
      <span>Creative Thinking</span>

      <span className="h-1 w-1 rounded-full bg-white/70" />

      <span>Smart Technology</span>

      <span className="h-1 w-1 rounded-full bg-white/70" />

      <span>Meaningful Impact</span>
    </div>

  </motion.div>
</section>


      {/* ================= INTRODUCTION ================= */}

      <section className="px-10 py-10">
        <div className="mx-auto grid max-w-8xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeUp}>
              <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-[#777]">
                <span className="h-px w-8 bg-[#202020]" />
                ABOUT THE SERVICE
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="max-w-xl text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-[#202020] sm:text-4xl md:text-5xl"
            >
              Making technology
              <span className="block text-[#999]">
                work smarter.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-7 text-sm leading-8 text-[#77716D] sm:text-base"
            >
              {description}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-sm leading-8 text-[#77716D] sm:text-base"
            >
              At Amayra Studios, we combine creativity and technology
              to develop practical digital solutions that help businesses
              solve real-world challenges and move forward.
            </motion.p>

            <motion.div variants={fadeUp}>
              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-3 border-b border-[#202020]/20 pb-2 text-sm font-semibold text-[#202020] transition-all hover:border-black"
              >
                Discuss Your Requirements
                <MoveUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[24px] bg-[#202020]">
             <ServiceImage
  src={service.image}
  alt={service.title}
  className="h-[350px] w-full object-cover sm:h-[420px] lg:h-[480px]"
/>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute bottom-7 left-7 right-7 sm:bottom-9 sm:left-9">
                <span className="text-[10px] font-semibold tracking-[0.25em] text-white/65">
                  THINK BEYOND LIMITS
                </span>

                <h3 className="mt-3 max-w-sm text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                  Creativity meets technology.
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 -z-10 hidden h-32 w-32 rounded-2xl border border-black/15 bg-black/[0.04] sm:block" />
          </motion.div>
        </div>
      </section>

      {/* ================= SOLUTIONS ================= */}

      <section
        id="our-solutions"
        className="relative overflow-hidden bg-[#171717] px-10 py-10"
      >
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/[0.06] blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-8xl">

          <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-white/50">
                <Sparkles size={15} className="text-white" />
                WHAT WE DO
              </span>

              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                Our solutions.
                <span className="block text-white/40">
                  Your next possibility.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/45">
              Explore our capabilities and discover how our solutions
              can support your business goals and ambitions.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature, index) => {
              const Icon = icons[index % icons.length];

              const title =
                typeof feature === "string"
                  ? feature
                  : feature.title;

              const detail =
                typeof feature === "string"
                  ? `We provide tailored ${feature.toLowerCase()} solutions designed to improve performance, simplify operations, and create value for your business.`
                  : feature.description;

              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-white/30 hover:bg-white/[0.08] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.07] text-white transition-all duration-300 group-hover:bg-white group-hover:text-[#171717]">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <span className="text-3xl font-semibold tracking-tight text-white/[0.10]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-9 text-lg font-semibold tracking-tight text-white">
                    {title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/45">
                    {detail}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] text-white/70">
                    OUR CAPABILITIES
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section className="px-10 py-10">
        <div className="mx-auto grid max-w-8xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-[#777]">
              <span className="h-px w-8 bg-[#202020]" />
              WHY CHOOSE Amayra
            </span>

            <h2 className="text-3xl font-semibold leading-[1.15] tracking-[-0.045em] text-[#202020] sm:text-4xl md:text-5xl">
              Better processes.
              <span className="block text-[#999]">
                Smarter outcomes.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-[#77716D] sm:text-base">
              We focus on building meaningful digital solutions
              that simplify workflows, improve performance, and
              create better experiences for your business and customers.
            </p>

            <div className="mt-10 grid gap-x-7 gap-y-6 sm:grid-cols-2">
              {serviceBenefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#202020]/10 text-[#202020]">
                    <Check size={14} strokeWidth={2.5} />
                  </div>

                  <p className="text-sm leading-6 text-[#555]">
                    {benefit}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Approach card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[24px] bg-[#191919] p-8 sm:p-10 md:p-12"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/[0.06] blur-[100px]" />

            <div className="relative z-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                <Lightbulb size={27} strokeWidth={1.6} />
              </div>

              <span className="mt-10 block text-[10px] font-bold tracking-[0.25em] text-white/40">
                THE Amayra APPROACH
              </span>

              <h3 className="mt-4 max-w-md text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                Innovation starts with the right idea.
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/50">
                We believe technology should do more than introduce
                something new. It should solve meaningful problems,
                simplify everyday work, and create better experiences
                for people and businesses.
              </p>

              <div className="mt-10 border-t border-white/10 pt-7">
                <p className="text-[10px] font-bold tracking-[0.25em] text-white/80">
                  Amayra STUDIOS
                </p>

                <p className="mt-2 text-sm text-white/50">
                  Creativity meets technology.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}

      {/* <section className="bg-[#EFEFEA] px-5 py-20 sm:px-8 md:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">
            <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-[#777]">
              <Target size={15} className="text-[#202020]" />
              HOW WE WORK
            </span>

            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#202020] sm:text-4xl md:text-5xl">
              From idea to
              <span className="block text-[#999]">
                digital impact.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77716D] sm:text-base">
              A thoughtful and structured approach to turning
              your business requirements into effective digital solutions.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            {serviceProcess.map((step, index) => (
              <motion.div
                key={step.number || index}
                variants={fadeUp}
                className="group relative rounded-2xl border border-black/[0.06] bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/[0.06] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-semibold tracking-tight text-[#202020]/10 transition-colors duration-300 group-hover:text-[#202020]/40">
                    {step.number || String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F3EF] text-[#777] transition-all group-hover:bg-[#202020] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                <h3 className="mt-8 text-lg font-semibold tracking-tight text-[#202020]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#77716D]">
                  {step.description}
                </p>

                {index !== serviceProcess.length - 1 && (
                  <div className="absolute -right-3 top-10 z-10 hidden text-[#aaa] lg:block">
                    <ChevronRight size={18} />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/* ================= TECHNOLOGIES ================= */}

      {/* <section className="bg-white px-5 py-20 sm:px-8 md:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">

          <span className="mb-6 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-[#777]">
            <span className="h-px w-8 bg-[#202020]" />
            TECHNOLOGY STACK
            <span className="h-px w-8 bg-[#202020]" />
          </span>

          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[#202020] sm:text-4xl md:text-5xl">
            Technology that
            <span className="block text-[#999]">
              powers innovation.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77716D] sm:text-base">
            We work with modern technologies, frameworks, and
            platforms to build reliable and scalable digital solutions.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {serviceTechnologies.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                className="rounded-full border border-black/10 bg-[#F8F7F2] px-5 py-3 text-xs font-semibold text-[#555] transition-all duration-300 hover:border-[#202020] hover:bg-[#202020] hover:text-white sm:px-6 sm:text-sm"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </section> */}

      {/* ================= FINAL CTA ================= */}

      {/* <section className="relative overflow-hidden bg-[#171717] px-5 py-24 sm:px-8 lg:px-16">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.06] blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
            <Rocket size={27} strokeWidth={1.6} />
          </div>

          <span className="mt-8 block text-[10px] font-bold tracking-[0.3em] text-white/65">
            LET'S BUILD THE FUTURE
          </span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl md:text-5xl">
            Have an idea?
            <span className="block text-white/45">
              Let's make it happen.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/50 sm:text-base">
            Whether you want to build a new digital product,
            improve your existing systems, or explore new possibilities,
            Amayra Studios is ready to help you move forward.
          </p>

          <Link
            href="/contact"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-[#DCDCDC]"
          >
            Let's Discuss Your Project
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </section> */}

    </main>
  );
}
