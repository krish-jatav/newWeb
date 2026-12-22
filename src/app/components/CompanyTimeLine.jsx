
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import Heading from "./Heading";

const timelineData = [
  {
    year: "The Beginning",
    date: "01 / OUR STORY",
    title: "Where imagination meets possibility.",
    description:
      "Every great idea starts with a vision. Amayara Studios was built around the belief that creativity and technology can come together to create meaningful digital experiences. Our journey began with a simple purpose: helping businesses turn ambitious ideas into reality.",
    image: "https://cdn.pixabay.com/photo/2015/09/09/19/56/office-932926_1280.jpg",
    accent: "#F16B50",
  },
  {
    year: "Our Vision",
    date: "02 / OUR PURPOSE",
    title: "Building beyond the ordinary.",
    description:
      "We believe technology should do more than solve problems. It should inspire, connect, and create new possibilities. Our focus is on combining creative thinking with modern technology to build experiences that make a difference.",
    image: "https://pixabay.com/images/download/startupstockphotos-student-849821_1920.jpg",
    accent: "#8873C9",
  },
  {
    year: "Our Growth",
    date: "03 / OUR CAPABILITIES",
    title: "Growing through ideas and innovation.",
    description:
      "From digital experiences and custom software to intelligent solutions and immersive technologies, we continue to expand our capabilities. Every project gives us an opportunity to learn, collaborate, and create something meaningful.",
    image: "https://cdn.pixabay.com/photo/2020/02/27/14/33/building-4884852_1280.jpg",
    accent: "#478B70",
  },
  {
    year: "Looking Ahead",
    date: "04 / THE FUTURE",
    title: "Creating what's next, together.",
    description:
      "Our journey is driven by curiosity, collaboration, and a passion for innovation. We look forward to partnering with ambitious businesses, exploring new technologies, and shaping digital experiences that move the future forward.",
    image: "https://cdn.pixabay.com/photo/2020/02/27/14/33/building-4884852_1280.jpg",
    accent: "#BB863A",
  },
];

export default function CompanyTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = timelineData[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      Math.min(prev + 1, timelineData.length - 1)
    );
  };

  return (
    <section className="bg-[#F8F7F2] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-8xl">
        {/* Header */}
       {/* Section Heading */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="mx-auto mb-14 max-w-3xl text-center"
>
  {/* Eyebrow */}
  <div className="mb-5 flex items-center justify-center gap-3">
    <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

    <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
      OUR JOURNEY
    </span>

    <Sparkles size={16} className="text-[#F16B50]" />
  </div>

  {/* Reusable Heading */}
  <Heading
    headingText="Every journey has a story to tell."
    tag="h2"
    align="center"
  />

  {/* Description */}
  <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base">
    Discover the ideas, purpose, and milestones that continue
    to shape the Amayara Studios journey.
  </p>
</motion.div>

        {/* Timeline Card */}
        <div className="overflow-hidden rounded-[28px] border border-black/[0.04] bg-white p-5 shadow-sm md:p-10 lg:p-12">
          {/* Timeline Navigation */}
          <div className="relative mb-12">
            <div className="absolute left-0 right-0 top-[15px] h-[2px] bg-[#EAE7E0]" />

            <motion.div
              className="absolute left-0 top-[15px] h-[2px] bg-[#F16B50]"
              initial={false}
              animate={{
                width: `${(activeIndex / (timelineData.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.4 }}
            />

            <div className="relative flex justify-between">
              {timelineData.map((item, index) => (
                <button
                  key={item.date}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${item.year}`}
                  aria-current={activeIndex === index ? "step" : undefined}
                  className="group flex flex-col items-center gap-3"
                >
                  <span
                    className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-[5px] transition-all duration-300 ${
                      activeIndex === index
                        ? "border-[#F16B50] bg-white"
                        : index < activeIndex
                        ? "border-[#F16B50] bg-[#F16B50]"
                        : "border-[#EAE7E0] bg-white group-hover:border-[#F16B50]"
                    }`}
                  >
                    {index < activeIndex && (
                      <span className="h-2 w-2 rounded-full bg-white" />
                    )}
                  </span>

                  <span
                    className={`hidden text-xs font-semibold tracking-wide transition-colors sm:block ${
                      activeIndex === index
                        ? "text-[#F16B50]"
                        : "text-[#A09B94]"
                    }`}
                  >
                    {item.year}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                >
                  <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#F8F7F2] px-4 py-2 text-[11px] font-semibold tracking-[0.15em] text-[#77716D]">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: activeItem.accent }}
                    />
                    {activeItem.date}
                  </span>

                  <h3
                    className="mb-5 text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-5xl"
                    style={{ color: "#202020" }}
                  >
                    {activeItem.title}
                  </h3>

                  <p className="max-w-xl text-sm leading-8 text-[#77716D] md:text-base">
                    {activeItem.description}
                  </p>

                  <div className="mt-8 flex items-center gap-3">
                    <span className="text-sm font-semibold text-[#202020]">
                      {activeItem.year}
                    </span>
                    <span className="h-px w-12 bg-[#F16B50]" />
                    <span className="text-xs tracking-wider text-[#A09B94]">
                      AMAYARA STUDIOS
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="mt-10 flex items-center gap-3">
                <button
                  onClick={handlePrevious}
                  disabled={activeIndex === 0}
                  aria-label="Previous milestone"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E1D9] text-[#202020] transition-all hover:border-[#F16B50] hover:bg-[#F16B50] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#202020]"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={handleNext}
                  disabled={activeIndex === timelineData.length - 1}
                  aria-label="Next milestone"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#202020] text-white transition-all hover:bg-[#F16B50] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-[#202020]"
                >
                  <ChevronRight size={20} />
                </button>

                <span className="ml-3 text-sm text-[#77716D]">
                  <span className="font-semibold text-[#202020]">
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>
                  {" / "}
                  {String(timelineData.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className="group relative h-[280px] overflow-hidden rounded-[22px] bg-[#F1EDE5] sm:h-[380px] lg:h-[450px]"
                >
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div>
                      <p className="mb-2 text-xs font-medium tracking-[0.2em] text-white/70">
                        THE AMAYARA STORY
                      </p>
                      <p className="text-2xl font-semibold text-white">
                        {activeItem.year}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md">
                      <ArrowUpRight size={21} />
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
