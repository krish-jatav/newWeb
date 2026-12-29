
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Sparkles } from "lucide-react";
import Heading from "./Heading";
import CTASection from "./CtaSection";

const testimonials = [
  {
    id: "01",
    name: "Client 01",
    position: "Digital Solutions",
    initials: "CS",
    color: "#F16B50",
    text: "The team understood our vision and translated it into a digital experience that felt intuitive, modern and aligned with our goals.",
  },
  {
    id: "02",
    name: "Client 02",
    position: "Technology & Innovation",
    initials: "TI",
    color: "#A78BFA",
    text: "What stood out was the combination of creative thinking and technical execution. The communication was clear and the final experience reflected our expectations.",
  },
  {
    id: "03",
    name: "Client 03",
    position: "Business Solutions",
    initials: "BS",
    color: "#6EE7B7",
    text: "We appreciated the thoughtful approach to solving our business challenges. Every stage felt structured and focused on creating something useful and impactful.",
  },
  {
    id: "04",
    name: "Client 04",
    position: "Creative & Digital",
    initials: "CD",
    color: "#FBBF24",
    text: "A great experience from idea to execution. The combination of design, innovation and technology helped us see new possibilities for our digital presence.",
  },
  {
    id: "05",
    name: "Client 05",
    position: "Product Development",
    initials: "PD",
    color: "#60A5FA",
    text: "The collaborative approach and attention to detail made the entire process smooth. We appreciated the focus on both creativity and functionality.",
  },
  {
    id: "06",
    name: "Client 06",
    position: "Digital Transformation",
    initials: "DT",
    color: "#F472B6",
    text: "The team brought fresh ideas and a thoughtful strategy to our project. The result gave us a stronger digital foundation for the future.",
  },
];

const TestimonialCard = ({ item }) => (
  <div className="group relative flex h-[190px] w-[320px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#8B5CF6]/20 bg-[#000000] p-5 transition-all duration-300 hover:border-[#A78BFA]/60 hover:bg-[#170D29] sm:w-[370px]">
    
    {/* Card Glow */}
    <div
      className="pointer-events-none absolute -right-16 -top-20 h-40 w-40 rounded-full opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-30"
      style={{ backgroundColor: item.color }}
    />

    {/* Client Details */}
    <div className="relative flex items-center justify-between gap-3">
      <div>
        <h3 className="text-sm font-semibold text-white">
          {item.name}
        </h3>
        <p className="mt-1 text-[11px] text-white/45">
          {item.position}
        </p>
      </div>

      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-xs font-bold"
        style={{
          backgroundColor: `${item.color}20`,
          color: item.color,
        }}
      >
        {item.initials}
      </div>
    </div>

    {/* Review */}
    <div className="relative mt-5">
      <Quote
        size={19}
        className="mb-2"
        style={{ color: item.color }}
      />
      <p className="text-[12px] leading-[1.8] text-white/70">
        "{item.text}"
      </p>
    </div>
  </div>
);

const TestimonialRow = ({ items, reverse = false, duration = 35 }) => {
  const repeatedItems = [...items, ...items];

  return (
    <div className="group relative overflow-hidden">
      <motion.div
        className="flex w-max gap-4 py-2"
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration,
          ease: "linear",
          repeat: Infinity,
        }}
        style={{ willChange: "transform" }}
      >
        {repeatedItems.map((item, index) => (
          <TestimonialCard
            key={`${item.id}-${index}`}
            item={item}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default function Testimonials() {
  return (
    <section className="relative isolate z-0 overflow-hidden bg-white py-16 ">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-[#6D28D9]/20 blur-[150px]" /> */}
        {/* <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#7C3AED]/15 blur-[150px]" /> */}

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(167,139,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.5) 1px, transparent 1px)",
            backgroundSize: "75px 75px",
          }}
        />
      </div>

   {/* Header */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="relative  mx-auto mb-12 max-w-3xl px-5 text-center"
>
  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30  px-3 py-1.5">
    <Quote size={11} className="text-[#000000]" />

    <span className="text-[9px] font-semibold tracking-[0.16em] text-[#000000]">
      TESTIMONIALS
    </span>
  </div>

  <div className="">
    <Heading
      headingText="What Our Clients Are Saying"
      tag="h2"
      align="center"
      color="black"
    />
  </div>

  <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-black sm:text-sm">
    Meaningful partnerships. Creative collaboration.
    Discover the experiences behind the work we create.
  </p>

  <div className="mt-4 flex justify-center">
    <Sparkles size={15} className="text-[#A78BFA]" />
  </div>
</motion.div>

      {/* Moving Testimonial Rows */}
      <div className="relative z-10 flex flex-col gap-5">

        {/* First Row - Left to Right */}
        {/* <TestimonialRow
          items={testimonials}
          duration={55}
        /> */}

        {/* Second Row - Right to Left */}
        <TestimonialRow
          items={[...testimonials].reverse()}
          reverse
          duration={65}
        />

      </div>

      {/* Side Fade Effects */}
      {/* <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#e1e0e0] to-transparent sm:w-44" /> */}
      {/* <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#fff] to-transparent sm:w-44" /> */}
    </section>
  );
}
