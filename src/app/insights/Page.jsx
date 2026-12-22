
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Clock3,
  CalendarDays,
  BookOpen,
  BrainCircuit,
  Palette,
  Code2,
  TrendingUp,
} from "lucide-react";

import Heading from "../Heading";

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
    <main className="overflow-hidden bg-[#F8F7F2] text-[#202020]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#110f0f]">
        <img
          src="/image_19.jpg"
          alt="Creative ideas and innovation at Amayara Studios"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/80" />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F16B50]/10 blur-[130px]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center md:px-10"
        >
          <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-[#F16B50]">
            <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
            IDEAS, KNOWLEDGE & PERSPECTIVES
            <Sparkles size={16} />
          </span>

          <Heading
            headingText="Insights"
            tag="h1"
            color="light"
            align="center"
          />

          <h2 className="mt-6 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            Ideas that inspire.
            <span className="block text-[#F16B50]">
              Insights that move you forward.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
            Explore fresh perspectives on technology, creativity,
            digital transformation, and the ideas shaping tomorrow.
            Stay curious. Keep discovering. Think beyond the ordinary.
          </p>

          <Link
            href="#latest-insights"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#F16B50] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#dc5b42]"
          >
            Explore Our Insights
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>
      </section>

      {/* FEATURED INSIGHT */}
      <section className="bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
                EDITOR'S PICK
              </span>
            </div>

            <span className="rounded-full border border-[#202020]/10 px-4 py-2 text-xs font-medium text-[#77716D]">
              Featured Article
            </span>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="grid overflow-hidden rounded-[2rem] bg-[#F8F7F2] lg:grid-cols-2"
          >
            <div className="relative min-h-[300px] overflow-hidden lg:min-h-[480px]">
              <img
                src={featuredInsight.image}
                alt={featuredInsight.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute left-6 top-6 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#202020]">
                Featured Insight
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 md:p-14">
              <span className="mb-5 w-fit rounded-full bg-[#FCE8E2] px-4 py-2 text-xs font-semibold text-[#E76B50]">
                {featuredInsight.category}
              </span>

              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl">
                {featuredInsight.title}
              </h2>

              <p className="mt-6 text-sm leading-8 text-[#77716D] md:text-base">
                {featuredInsight.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-[#77716D]">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {featuredInsight.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={15} />
                  {featuredInsight.readTime}
                </span>
              </div>

              <Link
                href="/contact"
                className="group mt-9 inline-flex w-fit items-center gap-3 text-sm font-semibold transition hover:text-[#F16B50]"
              >
                Explore This Topic
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LATEST INSIGHTS */}
      <section
        id="latest-insights"
        className="bg-[#F8F7F2] px-5 py-20 sm:px-8 md:py-28"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-14 max-w-3xl text-center"
          >
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
                EXPLORE & DISCOVER
              </span>
              <Sparkles size={16} className="text-[#F16B50]" />
            </div>

            <Heading
              headingText="Ideas worth exploring."
              tag="h2"
              align="center"
            />

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
              Discover articles, perspectives, and fresh thinking
              across the digital world.
            </p>
          </motion.div>

          {/* CATEGORY FILTER */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-3 text-xs font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#F16B50] text-white shadow-lg shadow-[#F16B50]/20"
                    : "border border-[#202020]/10 bg-white text-[#77716D] hover:border-[#F16B50] hover:text-[#F16B50]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* INSIGHT CARDS */}
          <motion.div
            layout
            className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredInsights
              .filter((insight) => !insight.featured)
              .map((insight, index) => (
                <motion.article
                  layout
                  key={insight.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="group overflow-hidden rounded-[1.6rem] border border-[#202020]/[0.06] bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(32,32,32,0.08)]"
                >
                  <div className="relative h-[230px] overflow-hidden">
                    <img
                      src={insight.image}
                      alt={insight.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    <span className={`absolute left-5 top-5 rounded-full px-4 py-2 text-[10px] font-semibold ${insight.color}`}>
                      {insight.category}
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="mb-5 flex flex-wrap items-center gap-4 text-[11px] text-[#99938E]">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={14} />
                        {insight.date}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock3 size={14} />
                        {insight.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold leading-snug tracking-tight transition group-hover:text-[#F16B50]">
                      {insight.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#77716D]">
                      {insight.description}
                    </p>

                    <div className="mt-7 border-t border-[#202020]/10 pt-5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-[#F16B50]"
                      >
                        Read More
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
          </motion.div>

          {filteredInsights.filter((insight) => !insight.featured).length === 0 && (
            <p className="py-12 text-center text-sm text-[#77716D]">
              No additional articles in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* TOPICS SECTION */}
      <section className="bg-white px-5 py-20 sm:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-3xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
                KNOWLEDGE AREAS
              </span>
              <Sparkles size={16} className="text-[#F16B50]" />
            </div>

            <Heading
              headingText="Explore what inspires us."
              tag="h2"
              align="center"
            />

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
              From emerging technologies to creative ideas,
              explore the subjects that shape our thinking.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic, index) => {
              const Icon = topic.icon;

              return (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-2xl border border-[#202020]/10 bg-[#F8F7F2] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#F16B50]/40 hover:shadow-xl"
                >
                  <div className={`mb-7 inline-flex rounded-2xl p-4 ${topic.color}`}>
                    <Icon size={26} />
                  </div>

                  <h3 className="text-lg font-semibold">
                    {topic.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#77716D]">
                    {topic.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#F16B50]">
                    Discover More
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section className="bg-[#202020] px-5 py-20 text-white sm:px-8 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#292725] px-7 py-16 text-center sm:px-12 md:py-20"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#F16B50]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#F16B50]/10 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mb-6 flex items-center justify-center gap-3 text-[#F16B50]">
              <BookOpen size={19} />
              <span className="text-xs font-bold tracking-[0.2em]">
                STAY CURIOUS
              </span>
              <Sparkles size={18} />
            </div>

            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl md:text-5xl">
              Keep exploring.
              <span className="block text-[#F16B50]">
                Keep moving forward.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/60 md:text-base">
              Great ideas deserve to be shared. Connect with our team
              to discuss technology, creativity, and what's possible
              for your business.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F16B50] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#dc5b42]"
            >
              Connect With Us
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
