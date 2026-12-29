
"use client";

import { useState } from "react";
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

const MagneticImage = ({ service, active, mousePosition }) => {
  const Icon = service.icon;

  return (
    <AnimatePresence mode="wait">
      {active && (
        <motion.div
          key={service.id}
          initial={{
            opacity: 0,
            scale: 0.88,
            rotate: -5,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: 0,
            x: mousePosition.x * 0.1,
            y: mousePosition.y * 0.1,
          }}
          exit={{
            opacity: 0,
            scale: 0.92,
            rotate: 4,
          }}
          transition={{
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute right-96 top-1/2 z-30 hidden h-52 w-72 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/40 shadow-2xl md:block"
        >
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

          <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
            <Icon size={17} />
            <span className="text-[10px] font-semibold tracking-[0.16em]">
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
      y: 28,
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
    <section className="relative overflow-hidden bg-[#F8F7F2] px-5 py-10 md:px-10 lg:px-16 ">
      <div className="mx-auto max-w-8xl">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 flex flex-col items-center text-center md:mb-20"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3.5 py-2">
            <Sparkles size={12} className="text-[#F16B50]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#202020]">
              What We Do
            </span>
          </div>

          <Heading
            headingText="Creative Solutions for a Digital World"
            tag="h2"
            align="center"
          />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base md:leading-8">
            We combine creativity, technology and innovation to
            build meaningful digital experiences that help
            businesses evolve, connect and move forward.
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
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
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
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setActiveService(null);
                  }
                }}
                className="group relative border-b border-[#DEDCD4]"
              >
                {/* Hover Background */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="pointer-events-none absolute inset-0 bg-white/70"
                />

                <Link
                  href={service.href}
                  className="relative z-10 flex items-center gap-4 py-7 sm:gap-6 md:gap-8 md:py-9"
                >
                  {/* Number */}
                  <span className="w-8 shrink-0 text-[11px] font-semibold tracking-wider text-[#A6A199] md:w-10 md:text-xs">
                    {service.id}
                  </span>

                  {/* Icon */}
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-500 md:h-14 md:w-14 md:rounded-2xl"
                    style={{
                      backgroundColor: isActive
                        ? service.accent
                        : `${service.accent}15`,
                      color: isActive ? "#FFFFFF" : service.accent,
                    }}
                  >
                    <Icon
                      size={23}
                      strokeWidth={1.7}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Service Details */}
                  <div className="relative z-10 min-w-0 flex-1">
                    <span
                      className="mb-2 block text-[9px] font-semibold tracking-[0.17em] transition-colors duration-300 md:text-[10px]"
                      style={{
                        color: isActive ? service.accent : "#96918A",
                      }}
                    >
                      {service.tag}
                    </span>

                    <h3
                      className="max-w-2xl text-base font-semibold leading-snug tracking-[-0.035em] text-[#242424] transition-colors duration-300 sm:text-xl md:text-2xl lg:text-[30px]"
                      style={{
                        color: isActive ? service.accent : "#242424",
                      }}
                    >
                      {service.title}
                    </h3>

                    <p className="mt-3 hidden max-w-xl text-[13px] leading-7 text-[#858078] md:block md:text-sm">
                      {service.description}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div
                    className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 sm:h-11 sm:w-11 md:h-14 md:w-14"
                    style={{
                      borderColor: isActive ? service.accent : "#DAD7CE",
                      backgroundColor: isActive
                        ? service.accent
                        : "transparent",
                      color: isActive ? "#FFFFFF" : "#242424",
                    }}
                  >
                    <ArrowUpRight
                      size={20}
                      className="transition-transform duration-500 group-hover:rotate-45"
                    />
                  </div>
                </Link>

                {/* Desktop Magnetic Image */}
                <MagneticImage
                  service={service}
                  active={isActive}
                  mousePosition={mousePosition}
                />

                {/* Mobile Image and Description */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                        y: -8,
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                        y: -8,
                      }}
                      transition={{
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden md:hidden"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="mb-5 h-52 w-full rounded-2xl object-cover"
                      />

                      <p className="mb-6 max-w-xl text-sm leading-7 text-[#77716D]">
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
