
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Building2,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  Landmark,
  Factory,
  CheckCircle2,
  Lightbulb,
  Layers3,
  ShieldCheck,
  Rocket,
  Globe2,
} from "lucide-react";
import Heading from "../components/Heading";


const industries = [
  {
    number: "01",
    title: "Education & E-Learning",
    description:
      "Transform learning experiences with intelligent digital platforms, interactive content, and technology-driven education solutions.",
    icon: GraduationCap,
    tags: ["E-Learning", "LMS", "Digital Classrooms"],
    color: "bg-[#FCE8E2]",
    iconColor: "text-[#E76B50]",
  },
  {
    number: "02",
    title: "Healthcare & Wellness",
    description:
      "Build connected healthcare experiences through intuitive applications, secure platforms, and smarter digital solutions.",
    icon: HeartPulse,
    tags: ["HealthTech", "Patient Apps", "Digital Care"],
    color: "bg-[#E5F0EA]",
    iconColor: "text-[#43866A]",
  },
  {
    number: "03",
    title: "Banking & Finance",
    description:
      "Enable seamless financial experiences with secure applications, intelligent automation, and scalable financial technology.",
    icon: Landmark,
    tags: ["FinTech", "Automation", "Security"],
    color: "bg-[#E8EBF8]",
    iconColor: "text-[#6675B8]",
  },
  {
    number: "04",
    title: "Retail & E-Commerce",
    description:
      "Create engaging shopping journeys with powerful e-commerce platforms, customer-focused experiences, and smart integrations.",
    icon: ShoppingBag,
    tags: ["E-Commerce", "RetailTech", "Customer Experience"],
    color: "bg-[#F8EEDC]",
    iconColor: "text-[#C58B37]",
  },
  {
    number: "05",
    title: "Manufacturing & Industry",
    description:
      "Improve business operations with connected systems, process automation, and technology that supports industrial growth.",
    icon: Factory,
    tags: ["Industry 4.0", "Automation", "Smart Operations"],
    color: "bg-[#E5EEF4]",
    iconColor: "text-[#4F829F]",
  },
  {
    number: "06",
    title: "Corporate & Enterprises",
    description:
      "Empower organizations with enterprise software, digital transformation, and scalable solutions built around business goals.",
    icon: Building2,
    tags: ["Enterprise", "SaaS", "Digital Transformation"],
    color: "bg-[#F0E8F6]",
    iconColor: "text-[#9366AE]",
  },
];

const capabilities = [
  {
    icon: Lightbulb,
    title: "Industry-focused thinking",
    description:
      "We understand that every industry has different challenges, workflows, and opportunities.",
  },
  {
    icon: Layers3,
    title: "Connected technology",
    description:
      "We bring software, AI, design, and digital experiences together to create meaningful solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Built for reliability",
    description:
      "We focus on creating dependable, secure, and scalable digital experiences.",
  },
  {
    icon: Rocket,
    title: "Ready for what's next",
    description:
      "We help businesses embrace emerging technologies and prepare for future growth.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function IndustyPage() {
  return (
    <main className="overflow-hidden bg-[#F8F7F2] text-[#202020]">

      {/* HERO SECTION */}
{/* HERO SECTION */}
<section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-[#110f0f]">

  {/* Background Image */}
  <img
    src="/image_19.jpg"
    alt="Industries and digital innovation at Amayara Studios"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/80" />

  {/* Decorative Glow */}
  <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F16B50]/10 blur-[120px]" />

  {/* Hero Content */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 text-center md:px-10"
  >
    <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-[#F16B50]">
      <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
      INDUSTRIES WE SERVE
      <Sparkles size={16} />
    </span>

    <Heading
      headingText="Industries"
      tag="h1"
      color="light"
      align="center"
    />

    <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
      Empowering industries.
      <span className="block text-[#F16B50]">
        Transforming possibilities.
      </span>
    </h2>

    <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
      Every industry has a unique story, challenges, and ambitions.
      At Amayara Studios, we bring creativity and technology together
      to build meaningful digital experiences that help businesses
      innovate, adapt, and grow.
    </p>

    <Link
      href="#industries"
      className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#F16B50] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#dc5b42]"
    >
      Explore Industries
      <ArrowUpRight
        size={18}
        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
      />
    </Link>
  </motion.div>
</section>

      {/* INDUSTRIES GRID */}
      <section
        id="industries"
        className="bg-white px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
                OUR INDUSTRY EXPERTISE
              </span>
              <Sparkles size={16} className="text-[#F16B50]" />
            </div>

            <Heading
              headingText="Solutions for every kind of ambition."
              tag="h2"
              align="center"
            />

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
              From emerging businesses to established enterprises,
              we help organizations explore new possibilities through
              thoughtful design and technology.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <motion.div
                  key={industry.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-[1.7rem] border border-[#202020]/[0.07] bg-[#F8F7F2] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#F16B50]/40 hover:bg-white hover:shadow-[0_20px_50px_rgba(32,32,32,0.07)] md:p-8"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className={`rounded-2xl p-4 ${industry.color} ${industry.iconColor}`}>
                      <Icon size={27} strokeWidth={1.7} />
                    </div>
                    <span className="text-sm font-semibold text-[#B5B0AA]">
                      / {industry.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    {industry.title}
                  </h3>

                  <p className="mt-4 min-h-[90px] text-sm leading-7 text-[#77716D]">
                    {industry.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {industry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#202020]/10 px-3 py-2 text-[10px] font-medium text-[#77716D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-[#202020]/10 pt-5">
                    <Link
                      href="/contact"
                      className="group/link inline-flex items-center gap-2 text-sm font-semibold transition hover:text-[#F16B50]"
                    >
                      Explore Solutions
                      <ArrowUpRight
                        size={17}
                        className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRY SOLUTIONS */}
      <section className="relative overflow-hidden bg-[#202020] px-5 py-20 text-white sm:px-8 md:py-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-white/50">
                BEYOND THE ORDINARY
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
              Different industries.
              <span className="text-[#F16B50]"> One </span>
              commitment to innovation.
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-8 text-white/60 md:text-base">
              We don't believe in one-size-fits-all technology.
              Our approach begins with understanding your business,
              your audience, and the challenges you want to solve.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F16B50] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#dc5b42]"
            >
              Discuss Your Project
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Lightbulb,
                title: "Understand",
                text: "Discover your business goals and industry challenges.",
              },
              {
                icon: Layers3,
                title: "Strategize",
                text: "Identify the right technology and creative direction.",
              },
              {
                icon: Rocket,
                title: "Create",
                text: "Build solutions designed around real-world needs.",
              },
              {
                icon: CheckCircle2,
                title: "Evolve",
                text: "Keep improving as your business grows and changes.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.08]"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-[#F16B50]/15 p-3 text-[#F16B50]">
                    <Icon size={23} />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY AMAYARA */}
      <section className="bg-[#F8F7F2] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
                THE AMAYARA APPROACH
              </span>
              <Sparkles size={16} className="text-[#F16B50]" />
            </div>

            <Heading
              headingText="What makes our approach different?"
              tag="h2"
              align="center"
            />

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
              Great digital solutions start with understanding people,
              solving real problems, and making technology work better
              for business.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-2xl border border-[#202020]/10 bg-white p-7 transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-7 inline-flex rounded-2xl bg-[#FCE8E2] p-4 text-[#F16B50]">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-semibold">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-[#77716D]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-5 py-20 sm:px-8 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#FCE8E2] px-7 py-16 text-center sm:px-12 md:py-20"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#F16B50]/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-white/60 blur-2xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mb-6 flex items-center justify-center gap-2 text-[#F16B50]">
              <Sparkles size={19} />
              <span className="text-xs font-bold tracking-[0.2em]">
                LET'S BUILD WHAT'S NEXT
              </span>
              <Sparkles size={19} />
            </div>

            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
              Your industry is evolving.
              <span className="block text-[#F16B50]">
                Let's evolve together.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#77716D] md:text-base">
              Have an idea, a challenge, or a vision for your business?
              Let's explore how the right digital solution can make
              a difference.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#202020] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#F16B50]"
            >
              Start a Conversation
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
