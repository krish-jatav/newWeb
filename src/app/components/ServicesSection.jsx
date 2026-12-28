
"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  BrainCircuit,
  Layers3,
  Smartphone,
  Glasses,
  Palette,
  Sparkles,
} from "lucide-react";

import Heading from "./Heading";

const services = [
  {
    id: "001",
    title: "AI & Intelligent Solutions",
    description:
      "Transform business operations with artificial intelligence, machine learning, intelligent automation and data-driven innovation.",
    icon: BrainCircuit,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85",
    tag: "SMART INNOVATION",
    href: "/services/ai-intelligent-solutions",
    accent: "#8873C9",
  },
  {
    id: "002",
    title: "Software, Enterprise & SaaS Solutions",
    description:
      "Build scalable enterprise software and powerful SaaS platforms designed to simplify workflows and accelerate business growth.",
    icon: Layers3,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    tag: "BUSINESS TECHNOLOGY",
    href: "/services/software-enterprise-saas",
    accent: "#478B70",
  },
  {
    id: "003",
    title: "Web & Mobile App Development",
    description:
      "Create high-performance applications with intuitive interfaces, seamless functionality and scalable architecture.",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1000&q=85",
    tag: "APPLICATION DEVELOPMENT",
    href: "/services/app-development",
    accent: "#F16B50",
  },
  {
    id: "004",
    title: "AR / VR / MR Solutions",
    description:
      "Bring ideas to life through immersive experiences that transform how people interact, learn and connect with technology.",
    icon: Glasses,
    image:
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=1000&q=85",
    tag: "IMMERSIVE TECHNOLOGY",
    href: "/services/ar-vr-mr",
    accent: "#5686B7",
  },
  {
    id: "005",
    title: "UI/UX & Product Design",
    description:
      "Design meaningful digital experiences with user-focused interfaces, creative thinking and intuitive product journeys.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85",
    tag: "CREATIVE EXPERIENCES",
    href: "/services/ui-ux-design",
    accent: "#8873C9",
  },
];

// Magnetic image component
const MagneticImage = ({ service, active, mousePosition }) => {
  const Icon = service.icon;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={service.id}
          initial={{
            opacity: 0,
            scale: 0.8,
            rotate: -8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
            x: mousePosition.x * 0.12,
            y: mousePosition.y * 0.12,
          }}
          exit={{
            opacity: 0,
            scale: 0.85,
            rotate: 8,
          }}
          transition={{
            opacity: { duration: 0.25 },
            scale: {
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            },
            rotate: { duration: 0.4 },
            x: {
              type: "spring",
              stiffness: 120,
              damping: 18,
            },
            y: {
              type: "spring",
              stiffness: 120,
              damping: 18,
            },
          }}
          className="pointer-events-none  absolute right-96 top-1/2 z-30 hidden h-48 w-64 -translate-y-1/2 overflow-hidden rounded-2xl shadow-2xl md:block"
        >
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
            <Icon size={17} />
            <span className="text-xs font-semibold tracking-wider">
              {service.tag}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(null);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setMousePosition({
      x: e.clientX - rect.left - rect.width / 2,
      y: e.clientY - rect.top - rect.height / 2,
    });
  };

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8F7F2] px-5 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-8xl">

        {/* Section Heading */}
        {/* Section Heading */}
<motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="mb-16 flex flex-col items-center text-center"
>
<div className="mb-4 flex items-center justify-center">
  <div className=" inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3 py-1.5">
    {/* <Sparkles size={11} className="text-white" /> */}

    <span className="text-[9px] font-semibold tracking-[0.16em] ">
      WHAT WE DO
    </span>
  </div>
</div>

  <Heading
    headingText="Creative Solutions for a Digital World"
    tag="h2"
    align="center"
  />

  <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-7 text-[#77736D] md:text-base">
    We combine creativity, technology and innovation to build
    meaningful digital experiences that help businesses move forward.
  </p>
</motion.div>

        {/* Services List */}
        <div className="relative border-t border-[#DEDCD4]">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeService === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                onMouseEnter={() => {
                  setActiveService(service.id);
                  setMousePosition({ x: 0, y: 0 });
                }}
                onMouseLeave={() => {
                  setActiveService(null);
                  setMousePosition({ x: 0, y: 0 });
                }}
                onMouseMove={handleMouseMove}
                onFocus={() => setActiveService(service.id)}
                onBlur={() => setActiveService(null)}
                className="group relative border-b border-[#DEDCD4]"
              >
                <Link
                  href={service.href}
                  className="relative z-10 flex items-center justify-between gap-5 py-8 md:py-10"
                >
                  {/* Number and Icon */}
                  <div className="flex shrink-0 items-center gap-4 md:gap-7">
                    <span className="text-xs font-semibold tracking-widest text-[#A6A199]">
                      {service.id}
                    </span>

                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 md:h-14 md:w-14"
                      style={{
                        backgroundColor: isActive
                          ? service.accent
                          : `${service.accent}18`,
                        color: isActive ? "#FFFFFF" : service.accent,
                      }}
                    >
                      <Icon size={23} strokeWidth={1.7} />
                    </div>
                  </div>

                  {/* Service Details */}
                  <div className="relative z-10 flex-1 pr-2 md:pr-10">
                    <span
                      className="mb-2 block text-[9px] font-bold tracking-[0.2em] transition-colors md:text-[10px]"
                      style={{
                        color: isActive ? service.accent : "#96918A",
                      }}
                    >
                      {service.tag}
                    </span>

                    <h3
                      className="max-w-2xl text-lg font-semibold tracking-tight text-[#242424] transition-all duration-300 md:text-3xl lg:text-4xl"
                      style={{
                        color: isActive ? service.accent : "#242424",
                      }}
                    >
                      {service.title}
                    </h3>

                    <p className="mt-3 hidden max-w-xl text-sm leading-7 text-[#858078] md:block">
                      {service.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 md:h-14 md:w-14"
                    style={{
                      borderColor: isActive ? service.accent : "#DAD7CE",
                      backgroundColor: isActive
                        ? service.accent
                        : "transparent",
                      color: isActive ? "#FFFFFF" : "#242424",
                    }}
                  >
                    <ArrowUpRight
                      size={22}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </div>
                </Link>

                {/* Magnetic Hover Image */}
                <MagneticImage
                  service={service}
                  active={isActive}
                  mousePosition={mousePosition}
                />

                {/* Mobile Image */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden md:hidden"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="mb-6 h-52 w-full rounded-2xl object-cover"
                      />

                      <p className="mb-6 text-sm leading-7 text-[#77736D]">
                        {service.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

     

      </div>
    </section>
  );
}
