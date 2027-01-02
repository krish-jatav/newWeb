
"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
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



<section className="relative flex md:h-screen items-center justify-center overflow-hidden bg-[#111]">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    alt="Industries and digital innovation at Amayra Studios"
    className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
  />

  {/* Cinematic Overlays */}
  <div className="absolute inset-0 bg-black/50" />
  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/75" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />

  {/* Decorative Glow */}
  <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a0d305]/10 blur-[120px]" />

  {/* Decorative Lines */}
  <div className="absolute inset-x-8 top-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />
  <div className="absolute inset-x-8 bottom-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />

  {/* Hero Content */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 py-24 text-center"
  >

    {/* Eyebrow */}
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="mb-8 flex items-center gap-3"
    >
      <span className="h-px w-8 bg-[#a0d305]" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-xs">
        Amayra Studios — Our Reach
      </span>
      <span className="h-px w-8 bg-[#a0d305]" />
    </motion.div>

    {/* Heading */}
    <Heading
      headingText="Industries"
      color="light"
      align="center"
    />

    {/* Main Title */}
    <h1 className="mt-6 max-w-4xl text-2xl font-semibold leading-[1.15] tracking-[-0.05em] text-white sm:text-5xl md:text-5xl">
      Empowering industries.
      <span className="block text-white/55">
        Transforming <span className="text-[#a0d305]">possibilities.</span>
      </span>
    </h1>

    {/* Description */}
    <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
      Every industry has a unique story, challenges, and ambitions.
      At Amayra Studios, we bring creativity and technology together
      to build meaningful digital experiences that help businesses
      innovate, adapt, and grow.
    </p>

    {/* Bottom Caption */}
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/40 sm:text-[10px]">
      <span>Innovation</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Technology</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Industry Growth</span>
    </div>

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
      
<section className="relative overflow-hidden bg-[#000000] px-5 py-20 text-white sm:px-8 md:py-28">

  {/* Background decoration */}
  <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
  <div className="pointer-events-none absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/[0.07]" />

  <div className="relative mx-auto grid max-w-8xl gap-14 lg:grid-cols-2 lg:items-center">

    {/* Left content */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-white" />

        <span className="text-xs font-semibold tracking-[0.2em] text-white/50">
          BEYOND THE ORDINARY
        </span>
      </div>

      <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
        Different industries.
        <span className="text-white/40"> One </span>
        commitment to innovation.
      </h2>

      <p className="mt-7 max-w-lg text-sm leading-8 text-white/60 md:text-base">
        We don't believe in one-size-fits-all technology.
        Our approach begins with understanding your business,
        your audience, and the challenges you want to solve.
      </p>

      <Link
        href="/contact"
        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition-all duration-300 hover:bg-white/80"
      >
        Discuss Your Project

        <ArrowUpRight
          size={18}
          className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </Link>
    </motion.div>

    {/* Right cards */}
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
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{ y: -5 }}
            className="group relative overflow-hidden rounded-2xl border border-white/[0.10] bg-white/[0.035] p-6 transition-all duration-500 hover:border-white/30 hover:bg-white/[0.08]"
          >
            {/* Card number */}
            <span className="absolute right-5 top-5 text-xs font-semibold tracking-widest text-white/20">
              0{index + 1}
            </span>

            {/* Icon */}
            <div className="mb-5 inline-flex rounded-xl border border-white/10 bg-white/[0.07] p-3 text-white transition-all duration-300 group-hover:bg-white group-hover:text-black">
              <Icon size={23} strokeWidth={1.6} />
            </div>

            <h3 className="text-lg font-semibold tracking-tight text-white">
              {item.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/50 transition-colors duration-300 group-hover:text-white/70">
              {item.text}
            </p>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-white transition-all duration-500 group-hover:w-full" />
          </motion.div>
        );
      })}
    </div>

  </div>
</section>

      {/* WHY Amayra */}
      <section className="bg-[#F8F7F2] px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
                THE Amayra APPROACH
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

    </main>
  );
}
