"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Clock3,
  CalendarDays,
  BrainCircuit,
  Palette,
  Code2,
  TrendingUp,
} from "lucide-react";

import Heading from "../components/Heading";

const insights = [
  {
    id: "01",
    category: "Artificial Intelligence",
    title: "How AI is transforming the way businesses work",
    description:
      "Explore how intelligent automation and AI-powered solutions are helping businesses rethink workflows and create new opportunities.",
    date: "December 12, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",
    color: "bg-[#FCE8E2] text-[#E76B50]",
    featured: true,
  },
  {
    id: "02",
    category: "UI/UX Design",
    title: "Why great user experience is more than just good design",
    description:
      "Discover how thoughtful design, usability, and user understanding shape digital products that people love using.",
    date: "December 08, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=85",
    color: "bg-[#F0E8F6] text-[#9366AE]",
  },
  {
    id: "03",
    category: "Technology",
    title: "Building scalable digital products for the future",
    description:
      "A look at the principles behind creating flexible, reliable, and future-ready digital platforms.",
    date: "December 02, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85",
    color: "bg-[#E5EEF4] text-[#4F829F]",
  },
  {
    id: "04",
    category: "Digital Transformation",
    title: "Turning digital transformation into real business value",
    description:
      "Understand how the right digital strategy can improve operations, strengthen customer experiences, and support growth.",
    date: "November 26, 2026",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    color: "bg-[#E5F0EA] text-[#43866A]",
  },
  {
    id: "05",
    category: "Development",
    title: "The role of modern web development in business growth",
    description:
      "Learn why performance, accessibility, and responsive development matter when building successful digital experiences.",
    date: "November 18, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
    color: "bg-[#F8EEDC] text-[#C58B37]",
  },
  {
    id: "06",
    category: "Innovation",
    title: "Creative thinking: The starting point of meaningful innovation",
    description:
      "Explore how creativity and strategic thinking can help businesses approach challenges from a fresh perspective.",
    date: "November 10, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=85",
    color: "bg-[#E8EBF8] text-[#6675B8]",
  },
];

const categories = [
  "All",
  "Artificial Intelligence",
  "UI/UX Design",
  "Technology",
  "Digital Transformation",
  "Development",
  "Innovation",
];

const topics = [
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description: "AI, automation and intelligent solutions.",
    color: "bg-[#FCE8E2] text-[#E76B50]",
  },
  {
    icon: Palette,
    title: "Design & Experience",
    description: "UI/UX, product thinking and creativity.",
    color: "bg-[#F0E8F6] text-[#9366AE]",
  },
  {
    icon: Code2,
    title: "Digital Technology",
    description: "Software, web and emerging technologies.",
    color: "bg-[#E5EEF4] text-[#4F829F]",
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    description: "Digital strategy and transformation.",
    color: "bg-[#E5F0EA] text-[#43866A]",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredInsights =
    activeCategory === "All"
      ? insights
      : insights.filter(
          (insight) => insight.category === activeCategory
        );

  const featuredInsight = insights[0];

  return (
    <main className="overflow-hidden  text-[#202020]">

      {/* HERO SECTION */}
   



<section className="relative flex md:min-h-[100vh] items-center justify-center overflow-hidden bg-[#111]">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    alt="Creative ideas and innovation at Amayra Studios"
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
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8"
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
        Amayra Studios — Knowledge & Ideas
      </span>

      <span className="h-px w-8 bg-[#a0d305]" />
    </motion.div>

    {/* Heading */}
    <Heading
      headingText="Insights"
      color="light"
      align="center"
    />

    {/* Main Title */}
    <h1 className="mt-6 max-w-4xl text-2xl font-semibold leading-[1.15] tracking-[-0.05em] text-white sm:text-5xl md:text-5xl">
      Ideas that inspire.
      <span className="block text-white/55">
        Insights that move you{" "}
        <span className="text-[#a0d305]">forward.</span>
      </span>
    </h1>

    {/* Description */}
    <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
      Explore fresh perspectives on technology, creativity,
      digital transformation, and the ideas shaping tomorrow.
      Stay curious. Keep discovering. Think beyond the ordinary.
    </p>

    {/* Bottom Caption */}
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/40 sm:text-[10px]">
      <span>Ideas</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Knowledge</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Innovation</span>
    </div>

  </motion.div>
</section>





      {/* FEATURED INSIGHT */}
{/* FEATURED INSIGHT */}
<section className="relative overflow-hidden bg-white px-5 py-10">

  <div className="mx-auto max-w-8xl">

  

    {/* Featured Card */}
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group grid overflow-hidden rounded-[1rem]  lg:grid-cols-2"
    >

      {/* Image */}
      <div className="relative min-h-[320px] rounded-2xl overflow-hidden sm:min-h-[420px] lg:min-h-[540px]">

        <img
          src={featuredInsight.image}
          alt={featuredInsight.title}
          className="absolute  inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

        {/* Image Label */}
        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-4 py-2.5 backdrop-blur-lg">
          <Sparkles size={13} className="text-white" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white">
            Featured Insight
          </span>
        </div>

        {/* Image Bottom */}
        <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-white/60">
              AMAYARA STUDIOS
            </p>
            <p className="mt-2 text-sm font-medium text-white">
              Ideas. Perspective. Progress.
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition duration-300 group-hover:-translate-y-1 group-hover:bg-white group-hover:text-black">
            <ArrowUpRight size={21} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative flex flex-col justify-center px-7 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-black/10 bg-white px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#333]">
            {featuredInsight.category}
          </span>

          <span className="text-[10px] font-medium uppercase tracking-wider text-[#999]">
            Featured Article
          </span>
        </div>

        <h2 className="max-w-xl text-3xl font-semibold leading-[1.13] tracking-[-0.045em] text-[#171717] sm:text-4xl lg:text-[46px]">
          {featuredInsight.title}
        </h2>

        <p className="mt-6 max-w-lg text-sm leading-8 text-[#777] sm:text-base">
          {featuredInsight.description}
        </p>

        {/* Metadata */}
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-black/10 pt-7">

          <div className="flex items-center gap-3">
            <CalendarDays size={16} className="text-[#888]" />
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-[#aaa]">
                Published
              </p>
              <p className="mt-1 text-xs font-medium text-[#444]">
                {featuredInsight.date}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock3 size={16} className="text-[#888]" />
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-wider text-[#aaa]">
                Reading Time
              </p>
              <p className="mt-1 text-xs font-medium text-[#444]">
                {featuredInsight.readTime}
              </p>
            </div>
          </div>

        </div>

        {/* CTA */}
        <Link
          href="/contact"
          className="group/link mt-10 inline-flex w-fit items-center gap-4 border-b border-black pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:border-[#777] hover:text-[#777]"
        >
          Explore This Topic

          <ArrowUpRight
            size={17}
            className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
          />
        </Link>

        {/* Decorative Number */}
        <span className="pointer-events-none absolute bottom-5 right-8 text-7xl font-semibold tracking-[-0.08em] text-black/[0.035] sm:text-8xl">
          01
        </span>

      </div>
    </motion.div>
  </div>
</section>

      {/* LATEST INSIGHTS */}
  <section
  id="latest-insights"
  className="relative overflow-hidden bg-[#F8F7F2] px-5 py-10"
>
  <div className="mx-auto max-w-7xl">

    {/* SECTION HEADER */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ duration: 0.7 }}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <div className="mb-5 flex items-center justify-center gap-3">
        <span className="h-1.5 w-1.5 rounded-full bg-black" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#77716D] sm:text-xs">
          Explore & Discover
        </span>
        <Sparkles size={15} className="text-black" />
      </div>

      <Heading
        headingText="Ideas worth exploring."
        secondLine=""
        tag="h2"
        align="center"
      />

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#77716D] sm:text-base sm:leading-8">
        Discover fresh perspectives, thoughtful insights, and ideas
        shaping the future of design, technology, and business.
      </p>

    
    </motion.div>

    {/* CATEGORY FILTER */}
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-12"
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5 border-b border-black/10 pb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-5 py-2.5 text-xs font-medium transition-all duration-300 ${
              activeCategory === category
                ? "border-black bg-black text-white"
                : "border-black/10 bg-white text-[#77716D] hover:border-black hover:bg-black hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </motion.div>

    {/* INSIGHT CARDS */}
    <motion.div
      layout
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {filteredInsights
        .filter((insight) => !insight.featured)
        .map((insight, index) => (
          <motion.article
            layout
            key={insight.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: index * 0.07,
            }}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white transition-all duration-500 hover:-translate-y-2 hover:border-black/20 hover:shadow-[0_24px_60px_rgba(0,0,0,0.08)]"
          >
            {/* IMAGE */}
            <div className="relative h-[230px] overflow-hidden sm:h-[250px]">
              <img
                src={insight.image}
                alt={insight.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute left-5 top-5">
                <span className="inline-flex items-center rounded-full border border-white/30 bg-black/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  {insight.category}
                </span>
              </div>

              <div className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-black">
                <ArrowUpRight size={19} />
              </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-1 flex-col p-6 sm:p-7">

              {/* META */}
              <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-wider text-[#99938E]">
                <span className="flex items-center gap-2">
                  <CalendarDays size={13} />
                  {insight.date}
                </span>

                <span className="flex items-center gap-2">
                  <Clock3 size={13} />
                  {insight.readTime}
                </span>
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-semibold leading-snug tracking-[-0.035em] text-[#202020] transition-colors duration-300 group-hover:text-[#77716D] sm:text-[22px]">
                {insight.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-4 line-clamp-3 text-sm leading-7 text-[#77716D]">
                {insight.description}
              </p>

              {/* FOOTER */}
              <div className="mt-auto pt-7">
                <div className="mb-5 h-px w-full bg-black/10" />

                <Link
                  href="/contact"
                  className="group/link inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-black"
                >
                  <span>Read Article</span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-all duration-300 group-hover/link:bg-black group-hover/link:text-white">
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </span>
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
    </motion.div>

    {/* EMPTY STATE */}
    {filteredInsights.filter((insight) => !insight.featured).length === 0 && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl border border-dashed border-black/20 bg-white px-6 py-16 text-center"
      >
        <Sparkles size={24} className="mx-auto mb-4 text-black" />

        <h3 className="text-lg font-semibold text-black">
          More insights coming soon.
        </h3>

        <p className="mt-2 text-sm text-[#77716D]">
          We are working on fresh ideas for this category.
        </p>
      </motion.div>
    )}



  </div>
</section>

     {/* <section className="relative overflow-hidden bg-[#F8F7F2] px-5 py-10">
  <div className="relative z-10 mx-auto max-w-7xl">

    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="h-px w-9 bg-black/40" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#77716D]">
          Knowledge Areas
        </span>
        <span className="h-px w-9 bg-black/40" />
      </div>

      <Heading
        headingText="Explore what inspires us."
        secondLine=""
        tag="h2"
        align="center"
        color="dark"
      />

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] sm:text-base">
        From emerging technologies to creative thinking, explore
        the ideas, disciplines, and innovations shaping our
        perspective on the digital world.
      </p>

    </motion.div>

    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {topics.map((topic, index) => {
        const Icon = topic.icon;

        return (
          <motion.div
            key={topic.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-black/[0.07] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-black/20 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] sm:p-8"
          >
            <div className="mb-9 flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#99938E]">
                AREA / {String(index + 1).padStart(2, "0")}
              </span>

              <ArrowUpRight
                size={18}
                className="text-[#99938E] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black"
              />
            </div>

            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl border border-black/10 bg-[#F8F7F2] text-black transition-all duration-500 group-hover:border-black group-hover:bg-black group-hover:text-white">
              <Icon size={25} strokeWidth={1.6} />
            </div>

            <h3 className="text-lg font-semibold tracking-tight text-[#202020] transition-colors duration-300 group-hover:text-black">
              {topic.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-7 text-[#77716D]">
              {topic.description}
            </p>

            <div className="mt-7 flex items-center justify-between border-t border-black/10 pt-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-black">
                Discover More
              </span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-all duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                <ArrowUpRight size={15} />
              </span>
            </div>

            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-black transition-all duration-500 group-hover:w-full" />
          </motion.div>
        );
      })}
    </div>

 
  </div>
</section> */}

   
    </main>
  );
}
