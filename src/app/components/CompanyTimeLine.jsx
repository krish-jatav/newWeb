
"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkles,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Heading from "./Heading";

const timelineData = [
  {
    year: "The Beginning",
    date: "01 / OUR STORY",
    title: "Where imagination meets possibility.",
    description:
      "Every great idea starts with a vision. Amayra Studios was built around the belief that creativity and technology can come together to create meaningful digital experiences. Our journey began with a simple purpose: helping businesses turn ambitious ideas into reality.",
    image:
      "https://cdn.pixabay.com/photo/2015/09/09/19/56/office-932926_1280.jpg",
  },
  {
    year: "Our Vision",
    date: "02 / OUR PURPOSE",
    title: "Building beyond the ordinary.",
    description:
      "We believe technology should do more than solve problems. It should inspire, connect, and create new possibilities. Our focus is on combining creative thinking with modern technology to build experiences that make a difference.",
    image:"https://images.unsplash.com/photo-1615914143778-1a1a6e50c5dd?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    year: "Our Growth",
    date: "03 / OUR CAPABILITIES",
    title: "Growing through ideas and innovation.",
    description:
      "From digital experiences and custom software to intelligent solutions and immersive technologies, we continue to expand our capabilities. Every project gives us an opportunity to learn, collaborate, and create something meaningful.",
    image:
      "https://cdn.pixabay.com/photo/2020/02/27/14/33/building-4884852_1280.jpg",
  },
  {
    year: "Looking Ahead",
    date: "04 / THE FUTURE",
    title: "Creating what's next, together.",
    description:
      "Our journey is driven by curiosity, collaboration, and a passion for innovation. We look forward to partnering with ambitious businesses, exploring new technologies, and shaping digital experiences that move the future forward.",
    image:
      "https://cdn.pixabay.com/photo/2020/02/27/14/33/building-4884852_1280.jpg",
  },
];

const transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
};

export default function CompanyTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeItem = timelineData[activeIndex];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % timelineData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handlePrevious = () => {
    setActiveIndex(
      (prev) => (prev - 1 + timelineData.length) % timelineData.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % timelineData.length);
  };

  const handleSelect = (index) => {
    setActiveIndex(index);
  };

  return (
    <section className="relative overflow-hidden bg-[#F8F7F2] px-5 py-10">
      <div className="relative z-10 mx-auto max-w-8xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={transition}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
        >
          <div className="mb-4 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#202020]">
              <Sparkles size={13} />
              Our Journey
            </span>
          </div>

          <Heading
            headingText="Every journey has a story to tell."
            tag="h2"
            align="center"
          />

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77716D] sm:text-base sm:leading-8">
            Discover the ideas, purpose, and milestones that continue
            to shape the Amayra Studios journey.
          </p>
        </motion.div>

        {/* Timeline Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          className="overflow-hidden rounded-2xl border border-black/[0.10] bg-white p-4  sm:rounded-[10px] sm:p-7 md:p-10 lg:p-12"
        >
          {/* Timeline Navigation */}
          <div className="relative mb-10 px-1 sm:mb-14 sm:px-3">
            <div className="absolute left-4 right-4 top-[13px] h-px bg-[#E9E7E2] sm:left-5 sm:right-5" />

            <motion.div
              className="absolute left-4 top-[13px] h-px bg-[#202020] sm:left-5"
              initial={false}
              animate={{
                width: `calc((100% - 40px) * ${activeIndex / (timelineData.length - 1)})`,
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />

            <div className="relative flex items-start justify-between">
              {timelineData.map((item, index) => {
                const isActive = activeIndex === index;
                const isCompleted = index < activeIndex;

                return (
                  <button
                    key={item.date}
                    onClick={() => handleSelect(index)}
                    aria-label={`View ${item.year}`}
                    aria-current={isActive ? "step" : undefined}
                    className="group flex min-w-0 flex-1 flex-col items-center gap-3 outline-none"
                  >
                    <motion.span
                      animate={{ scale: isActive ? 1.12 : 1 }}
                      className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full border-[5px] bg-white transition-colors duration-300 sm:h-8 sm:w-8 ${
                        isActive || isCompleted
                          ? "border-[#202020]"
                          : "border-[#E5E2DC] group-hover:border-[#77716D]"
                      }`}
                    >
                      {(isActive || isCompleted) && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? "bg-[#202020]" : "bg-[#77716D]"
                          }`}
                        />
                      )}
                    </motion.span>

                    <span
                      className={`hidden text-[11px] font-semibold tracking-wide transition-colors sm:block md:text-xs ${
                        isActive ? "text-[#202020]" : "text-[#A09B94]"
                      }`}
                    >
                      {item.year}
                    </span>

                    <span
                      className={`text-[9px] font-semibold sm:hidden ${
                        isActive ? "text-[#202020]" : "text-[#A09B94]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">

            {/* Text */}
            <div className="order-2 min-w-0 lg:order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={transition}
                >
                  <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#F8F7F2] px-3 py-2 text-[10px] font-semibold tracking-[0.15em] text-[#77716D] sm:px-4 sm:text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#202020]" />
                    {activeItem.date}
                  </span>

                  <h3 className="mb-5 max-w-xl text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-[#202020]">
                    {activeItem.title}
                  </h3>

                  <p className="max-w-xl text-sm leading-7 text-[#77716D] sm:text-[15px] sm:leading-8">
                    {activeItem.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <span className="text-sm font-semibold text-[#202020]">
                      {activeItem.year}
                    </span>

                    <span className="h-px w-8 bg-[#C8C4BC]" />

                    <span className="text-[10px] font-medium tracking-[0.16em] text-[#A09B94]">
                      Amayra STUDIOS
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              {/* <div className="mt-9 flex items-center gap-3">
                <button
                  onClick={handlePrevious}
                  aria-label="Previous milestone"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E4DE] text-[#202020] transition-all duration-300 hover:border-[#202020] hover:bg-[#202020] hover:text-white sm:h-11 sm:w-11"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={handleNext}
                  aria-label="Next milestone"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E4DE] text-[#202020] transition-all duration-300 hover:border-[#202020] hover:bg-[#202020] hover:text-white sm:h-11 sm:w-11"
                >
                  <ChevronRight size={18} />
                </button>

                <span className="ml-2 text-[11px] font-semibold tracking-wider text-[#A09B94]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(timelineData.length).padStart(2, "0")}
                </span>

                <span className="ml-auto flex items-center gap-2 text-[9px] font-semibold tracking-[0.12em] text-[#A09B94] sm:text-[10px]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPaused ? "bg-[#A09B94]" : "animate-pulse bg-[#202020]"
                    }`}
                  />
                  {isPaused ? "PAUSED" : "AUTO PLAY"}
                </span>
              </div> */}
            </div>

            {/* Image */}
            <div className="order-1 min-w-0 lg:order-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.97, x: 12 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.97, x: -12 }}
                  transition={transition}
                  className="group relative h-[240px] overflow-hidden rounded-xl bg-[#EEECE7] sm:h-[340px] sm:rounded-2xl lg:h-[440px]"
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between sm:bottom-7 sm:left-7 sm:right-7">
                    <div>
                      <p className="mb-2 text-[9px] font-medium tracking-[0.2em] text-white/70 sm:text-[10px]">
                        THE Amayra STORY
                      </p>

                      <p className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {activeItem.year}
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-white group-hover:text-[#202020] sm:h-12 sm:w-12">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
