
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Quote,
  Star,
  Sparkles,
} from "lucide-react";
import CTASection from "./CtaSection";
import Heading from "./Heading";

const testimonials = [
  {
    id: "01",
    text: "The team understood our vision and translated it into a digital experience that felt intuitive, modern and aligned with our goals. The attention to detail throughout the process was impressive.",
    name: "Client Testimonial",
    position: "Digital Solutions",
    initials: "CS",
    color: "#F16B50",
    bg: "#F9E5DF",
  },
  {
    id: "02",
    text: "What stood out was the combination of creative thinking and technical execution. The approach was collaborative, the communication was clear and the final experience reflected our expectations.",
    name: "Client Testimonial",
    position: "Technology & Innovation",
    initials: "TI",
    color: "#8873C9",
    bg: "#EAE5F7",
  },
  {
    id: "03",
    text: "We appreciated the thoughtful approach to solving our business challenges. Every stage felt structured and focused on creating something useful, scalable and impactful.",
    name: "Client Testimonial",
    position: "Business Solutions",
    initials: "BS",
    color: "#478B70",
    bg: "#DCECE3",
  },
  {
    id: "04",
    text: "A great experience from idea to execution. The combination of design, innovation and technology helped us see new possibilities for our digital presence.",
    name: "Client Testimonial",
    position: "Creative & Digital",
    initials: "CD",
    color: "#BB863A",
    bg: "#F5E9CE",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = testimonials[activeIndex];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F7F2] px-5 py-24  md:py-10">

      <div className="mx-auto max-w-8xl">

        {/* Header */}
        
{/* Centered Header */}
{/* Section Heading */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="mx-auto mb-14 max-w-4xl text-center"
>
  {/* Eyebrow */}
  <div className="mb-6 flex items-center justify-center gap-3">
    <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

    <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
      CLIENT EXPERIENCES
    </span>

    <Sparkles size={16} className="text-[#F16B50]" />
  </div>

  {/* Reusable Heading */}
  <Heading
    headingText="Don't just take our word for it."
    tag="h2"
    align="center"
  />

  {/* Description */}
  <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
    Meaningful partnerships create meaningful results.
    Here's the kind of experience we aim to deliver
    through creativity, collaboration and technology.
  </p>
</motion.div>


        {/* Testimonial Card */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#211f1f] p-7 md:p-12 ">

          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#F16B50]/10 blur-3xl" />

          <div className="relative z-10 grid gap-12 lg:grid-cols-[0.8fr_2fr] lg:items-center">

            {/* Left Side */}
            <div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F16B50]/15 text-[#F16B50]">
                <Quote size={32} />
              </div>

              <p className="mt-8 text-xs font-semibold tracking-[0.2em] text-white/40">
                WORDS THAT MATTER
              </p>

              <h3 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-4xl">
                Built on trust.
                <span className="block text-[#F16B50]">
                  Driven by ideas.
                </span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/50">
                Every partnership is an opportunity to create
                something better together.
              </p>

              {/* Navigation */}
              <div className="mt-10 flex items-center gap-3">

                <button
                  onClick={prevSlide}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-[#F16B50] hover:bg-[#F16B50]"
                >
                  <ArrowLeft size={19} />
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F16B50] text-white transition-all duration-300 hover:bg-white hover:text-[#202020]"
                >
                  <ArrowRight size={19} />
                </button>

              </div>
            </div>

            {/* Right Side */}
            <div className="relative min-h-[320px]">

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.4 }}
                  className="flex h-full flex-col justify-between"
                >

                  {/* Stars - decorative, not a verified rating */}
                  <div className="mb-8 flex gap-1 text-[#F16B50]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={17}
                        fill="currentColor"
                        strokeWidth={1}
                      />
                    ))}
                  </div>

                  <blockquote className="text-xl font-medium leading-relaxed tracking-tight text-white md:text-2xl lg:text-[30px]">
                    "{current.text}"
                  </blockquote>

                  {/* Client Information */}
                  <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-7">

                    <div className="flex items-center gap-4">

                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold"
                        style={{
                          backgroundColor: current.bg,
                          color: current.color,
                        }}
                      >
                        {current.initials}
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-white">
                          {current.name}
                        </h4>

                        <p className="mt-1 text-xs text-white/45">
                          {current.position}
                        </p>
                      </div>

                    </div>

                    <span className="text-sm font-semibold tracking-widest text-white/30">
                      {current.id} / 0{testimonials.length}
                    </span>

                  </div>

                </motion.div>
                
              </AnimatePresence>

            </div>
            
          </div>
          
        </div>

       

        {/* Pagination */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show testimonial ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-10 bg-[#F16B50]"
                  : "w-4 bg-[#202020]/15 hover:bg-[#F16B50]/50"
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
