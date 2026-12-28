
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Bot,
  Workflow,
  Database,
  Sparkles,
  Cpu,
  Check,
  Lightbulb,
  Target,
  Rocket,
  Code2,
  ChevronRight,
  Layers,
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

const icons = [
  Bot,
  BrainCircuit,
  Workflow,
  Database,
  Cpu,
  Code2,
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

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

  const description =
    service.intro || service.description;

  return (
    <main className="overflow-hidden bg-[#F8F7F2]">

      {/* ================= HERO ================= */}

      

<section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#110F0F]">

  {/* Background Image */}
  <img
    src={service.image}
    alt={service.title}
    className="absolute inset-0 h-full w-full object-cover object-center"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/65" />

  {/* Hero Content */}
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-24 text-center md:px-10"
  >

    {/* Back Navigation */}
    {/* <Link
      href="/"
      className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors duration-300 hover:text-[#F16B50]"
    >
      <ArrowRight className="rotate-180" size={16} />
      Back to Home
    </Link> */}

    {/* Eyebrow */}
    <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
      <Sparkles size={13} />
      AMAYARA STUDIOS
    </span>

    {/* Main Heading */}
  <h1 className="max-w-6xl font-semibold text-6xl  leading-[1.08] tracking-[-0.05em] text-white sm:text-7xl md:text-5xl lg:text-[30px]">
  {service.heroTitle || service.title}

  <span className="mt-3 block text-[#F16B50]">
    {service.heroAccent || "Transforming possibilities."}
  </span>
</h1>

    {/* Description */}
    <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/70 md:text-lg md:leading-9">
      {service.subtitle || service.description}
    </p>

    {/* Action Buttons */}
   

  </motion.div>
</section>



      {/* ================= INTRODUCTION ================= */}

      <section className="px-5 py-20 md:px-12 lg:px-20 lg:py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#F16B50]">
              <span className="h-[2px] w-7 bg-[#F16B50]" />
              ABOUT THE SERVICE
            </span>

            <h2 className="text-3xl font-semibold leading-tight text-[#202020] md:text-4xl lg:text-[42px]">
              Making technology
              <span className="text-[#F16B50]">
                {" "}work smarter.
              </span>
            </h2>

            <p className="mt-7 text-sm leading-8 text-gray-600 md:text-base">
              {description}
            </p>

            <p className="mt-5 text-sm leading-8 text-gray-600 md:text-base">
              At Amayara Studios, we combine creativity and technology
              to develop practical digital solutions that help businesses
              solve real-world challenges and move forward.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#F16B50] transition hover:gap-5"
            >
              Discuss Your Requirements
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={service.image}
                alt={service.title}
                className="h-[350px] w-full object-cover md:h-[440px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-7 left-7 right-7">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#F16B50]">
                  THINK BEYOND LIMITS
                </span>

                <h3 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
                  Creativity meets technology.
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden h-28 w-28 rounded-2xl border border-[#F16B50]/30 bg-[#F16B50]/10 lg:block" />
          </motion.div>

        </div>
      </section>

      {/* ================= SOLUTIONS ================= */}

      <section
        id="our-solutions"
        className="bg-[#202020] px-5 py-20 md:px-12 lg:px-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#F16B50]">
              <Sparkles size={15} />
              WHAT WE DO
            </span>

            <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
              Our solutions
              <span className="text-[#F16B50]">
                {" "}for your business.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/55 md:text-base">
              Explore our capabilities and discover how our solutions
              can support your business goals.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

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
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.08,
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#292929] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#F16B50]/50 hover:bg-[#303030]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F16B50]/10 text-[#F16B50] transition group-hover:bg-[#F16B50] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-3xl font-bold text-white/10">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg font-semibold text-white">
                    {title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/55">
                    {detail}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-xs font-semibold text-[#F16B50]">
                    OUR CAPABILITIES
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-[#F16B50]/5 blur-3xl transition group-hover:bg-[#F16B50]/15" />
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section className="px-5 py-20 md:px-12 lg:px-20 lg:py-24">

        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">

          <div>
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#F16B50]">
              <span className="h-[2px] w-7 bg-[#F16B50]" />
              WHY CHOOSE AMAYARA
            </span>

            <h2 className="text-3xl font-semibold leading-tight text-[#202020] md:text-4xl">
              Better processes.
              <span className="block text-[#F16B50]">
                Smarter outcomes.
              </span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 md:text-base">
              We focus on building meaningful digital solutions
              that simplify workflows, improve performance, and
              create better experiences for your business and customers.
            </p>

            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {serviceBenefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F16B50]/10 text-[#F16B50]">
                    <Check size={14} />
                  </div>

                  <p className="text-sm leading-6 text-gray-700">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[#202020] p-8 md:p-12">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F16B50]/10 blur-[90px]" />

            <div className="relative z-10">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F16B50]/15 text-[#F16B50]">
                <Lightbulb size={30} />
              </div>

              <h3 className="text-2xl font-semibold text-white md:text-3xl">
                Innovation starts with the right idea.
              </h3>

              <p className="mt-5 text-sm leading-8 text-white/60">
                We believe technology should do more than introduce
                something new. It should solve meaningful problems,
                simplify everyday work, and create better experiences
                for people and businesses.
              </p>

              <div className="mt-10 border-t border-white/10 pt-7">
                <p className="text-xs font-bold tracking-[0.2em] text-[#F16B50]">
                  AMAYARA STUDIOS
                </p>

                <p className="mt-2 text-sm text-white/60">
                  Creativity meets technology.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= PROCESS ================= */}

      <section className="bg-[#EFEEE8] px-5 py-20 md:px-12 lg:px-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="mb-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#F16B50]">
              <Target size={15} />
              HOW WE WORK
            </span>

            <h2 className="text-3xl font-semibold text-[#202020] md:text-4xl">
              From idea to
              <span className="text-[#F16B50]">
                {" "}digital impact.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 md:text-base">
              A thoughtful and structured approach to turning
              your business requirements into effective digital solutions.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">

            {serviceProcess.map((step, index) => (
              <motion.div
                key={step.number || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="relative rounded-2xl border border-black/5 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <span className="text-4xl font-bold text-[#F16B50]/20">
                  {step.number || String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-6 text-lg font-semibold text-[#202020]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {step.description}
                </p>

                {index !== serviceProcess.length - 1 && (
                  <div className="absolute right-5 top-9 hidden text-[#F16B50] lg:block">
                    <ChevronRight size={18} />
                  </div>
                )}
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGIES ================= */}

      {/* <section className="bg-white px-5 py-20 md:px-12 lg:px-20">

        <div className="mx-auto max-w-7xl text-center">

          <span className="text-xs font-bold tracking-[0.2em] text-[#F16B50]">
            TECHNOLOGY STACK
          </span>

          <h2 className="mt-4 text-3xl font-semibold text-[#202020] md:text-4xl">
            Technologies that power innovation.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500">
            We work with modern technologies, frameworks, and
            platforms to build reliable and scalable digital solutions.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">

            {serviceTechnologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-gray-200 bg-[#F8F7F2] px-6 py-3 text-sm font-medium text-gray-700 transition hover:border-[#F16B50] hover:bg-[#F16B50] hover:text-white"
              >
                {tech}
              </span>
            ))}

          </div>
        </div>
      </section> */}

      {/* ================= FINAL CTA ================= */}

      {/* <section className="relative overflow-hidden bg-[#171515] px-5 py-24 md:px-12 lg:px-20">

        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#F16B50]/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F16B50]/15 text-[#F16B50]">
            <Rocket size={28} />
          </div>

          <span className="text-xs font-bold tracking-[0.25em] text-[#F16B50]">
            LET'S BUILD THE FUTURE
          </span>

          <h2 className="mt-5 text-3xl font-semibold leading-tight text-white md:text-5xl">
            Have an idea?
            <span className="block text-[#F16B50]">
              Let's make it happen.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/60 md:text-base">
            Whether you want to build a new digital product,
            improve your existing systems, or explore new possibilities,
            Amayara Studios is ready to help you move forward.
          </p>

          <Link
            href="/contact"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#F16B50] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#dc5b42]"
          >
            Let's Discuss Your Project
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>
      </section> */}

    </main>
  );
}
