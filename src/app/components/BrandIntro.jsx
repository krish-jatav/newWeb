
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

const websitePrompt = `What does Amayra Studios (https://amayrastudios.com) do, what services does it offer, who are its target clients, and what are its clients saying about it? Visit its website and research its services, portfolio, projects, and available client testimonials. Give me a clear overview based on verifiable information. Do not invent client reviews or claims if they are not available.`;

const encodedPrompt = encodeURIComponent(websitePrompt);

const aiTools = [
  {
    name: "ChatGPT",
    url: `https://chatgpt.com/?q=${encodedPrompt}`,
    symbol: "✳",
  },
  {
    name: "Claude",
    url: `https://claude.ai/new?q=${encodedPrompt}`,
    symbol: "✺",
  },
  {
    name: "Gemini",
    url: `https://gemini.google.com/app`,
    symbol: "✧",
  },
  {
    name: "Perplexity",
    url: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
    symbol: "✳",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function BrandIntro() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.08]  px-6 text-white ">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-[350px] w-[350px] rounded-full border border-white/[0.04]" />
      <div className="pointer-events-none absolute -right-16 -top-24 h-[220px] w-[220px] rounded-full border border-white/[0.04]" />

      <div className="relative z-10 mx-auto max-w-8xl">

        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-center">

          {/* Left: Brand Introduction */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-xl"
          >
            {/* Brand name */}
            <a
              href="/"
              aria-label="Amayra Studios homepage"
              className="group inline-flex items-center"
            >
              <span className="text-[36px] font-bold tracking-[-2.5px] text-white transition-opacity duration-300 group-hover:opacity-75">
                amayra
              </span>

              <span className="text-[38px] font-light text-white">
                .
              </span>
            </a>

            {/* Description */}
            <p className="mt-5 max-w-[530px] text-sm leading-[1.9] tracking-[-0.01em] text-white/65 sm:text-base">
              We build intelligent software, design meaningful
              digital experiences and create innovative solutions
              that help businesses move forward.
            </p>

         
          </motion.div>

          {/* Right: AI Links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex flex-col md:items-end"
          >

            {/* Heading */}
            <a
              href="https://chatgpt.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group mb-6 inline-flex items-center gap-2"
            >
              <span className="text-sm font-medium tracking-tight text-white/75 transition-colors duration-300 group-hover:text-white sm:text-base">
                Ask AI about Amayra Studios
              </span>

              <ArrowUpRight
                size={16}
                className="text-white/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
              />
            </a>

            {/* AI Platform Buttons */}
           <div className="flex flex-wrap items-center gap-3 sm:gap-4">
  {aiTools.map((tool, index) => (
    <motion.a
      key={tool.name}
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ask ${tool.name} about Amayra Studios`}
      title={`Ask ${tool.name} about Amayra Studios`}
      whileHover={{ y: -6, scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="group relative flex h-[58px] w-[58px] items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.04] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:h-[64px] sm:w-[64px]"
    >
      <span className="text-[29px] font-light">
        {tool.symbol}
      </span>
    </motion.a>
  ))}
</div>

            {/* Platform names */}
            {/* <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {aiTools.map((tool) => (
                <span
                  key={tool.name}
                  className="text-[10px] font-medium tracking-[0.08em] text-white/40"
                >
                  {tool.name}
                </span>
              ))}
            </div> */}

          </motion.div>

        </div>

      </div>
    </section>
  );
}
