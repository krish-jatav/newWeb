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
  },
{
  id: "004",
  title: "Immersive Technology & Digital Learning",
  description:
    "Create immersive learning experiences through augmented reality, virtual reality, mixed reality and interactive digital education solutions.",
  icon: Glasses,
  image:
    "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=1000&q=85",
  tag: "IMMERSIVE EXPERIENCES",
  href: "/services/immersive-digital-learning",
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
            x: mousePosition.x * 0.08,
            y: mousePosition.y * 0.08,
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
          className="pointer-events-none absolute right-20 top-1/2 z-30 hidden h-52 w-72 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/20 shadow-[0_25px_70px_rgba(0,0,0,0.5)] md:block lg:right-28"
        >
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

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
    <section className="relative isolate overflow-hidden bg-black px-5 py-10">

      {/* Subtle Background Texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.07),transparent_45%)]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* SECTION HEADING */}
       <motion.div
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  className="mb-16 md:mb-20"
>
  <Heading
    eyebrow="What We Do"
    headingText="Creative Solutions for"
    secondLine="a Digital World."
    subtitle="We combine creativity, technology and innovation to build meaningful digital experiences that help businesses evolve, connect and move forward."
    color="light"
    size=""
    underline={false}
  />
</motion.div>

        {/* SERVICES LIST */}
        <div className="relative border-t border-white/15">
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
                className="group relative border-b border-white/15"
              >
                {/* HOVER BACKGROUND */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="pointer-events-none absolute inset-0 bg-white/[0.06]"
                />

                {/* WHITE LEFT ACCENT */}
                <motion.div
                  initial={false}
                  animate={{
                    scaleY: isActive ? 1 : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-0 h-full w-[3px] origin-center rounded-full bg-white"
                />

                <Link
                  href={service.href}
                  className="relative z-10 flex items-center gap-4 py-7 pl-3 sm:gap-6 md:gap-8 md:py-9"
                >
                  {/* NUMBER */}
                  <span
                    className={`w-8 shrink-0 text-[11px] font-semibold tracking-wider transition-colors duration-300 md:w-10 md:text-xs ${
                      isActive ? "text-white" : "text-white/35"
                    }`}
                  >
                    {service.id}
                  </span>

                  {/* ICON */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 md:h-14 md:w-14 md:rounded-2xl ${
                      isActive
                        ? "border-white/40 bg-white text-black"
                        : "border-white/10 bg-white/[0.05] text-white"
                    }`}
                  >
                    <Icon
                      size={23}
                      strokeWidth={1.7}
                      className="transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* SERVICE DETAILS */}
                  <div className="relative z-10 min-w-0 flex-1">
                    <span
                      className={`mb-2 block text-[9px] font-semibold tracking-[0.17em] transition-colors duration-300 md:text-[10px] ${
                        isActive ? "text-white" : "text-white/40"
                      }`}
                    >
                      {service.tag}
                    </span>

                    <h3
                      className={`max-w-2xl text-base font-semibold leading-snug tracking-[-0.035em] transition-colors duration-300 sm:text-xl md:text-2xl lg:text-[30px] ${
                        isActive ? "text-white" : "text-white/85"
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p className="mt-3 hidden max-w-xl text-[13px] leading-7 text-white/45 md:block md:text-sm">
                      {service.description}
                    </p>
                  </div>

                  {/* ARROW */}
                  <div
                    className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 sm:h-11 sm:w-11 md:h-14 md:w-14 ${
                      isActive
                        ? "border-white bg-white text-black"
                        : "border-white/20 bg-transparent text-white"
                    }`}
                  >
                    <ArrowUpRight
                      size={20}
                      className="transition-transform duration-500 group-hover:rotate-45"
                    />
                  </div>
                </Link>

                {/* DESKTOP MAGNETIC IMAGE */}
                <MagneticImage
                  service={service}
                  active={isActive}
                  mousePosition={mousePosition}
                />

                {/* MOBILE IMAGE AND DESCRIPTION */}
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
                      className="overflow-hidden p-4 md:hidden"
                    >
                      <div className="relative mb-5 overflow-hidden rounded-2xl">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-52 w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                        <span className="absolute bottom-4 left-4 text-[10px] font-semibold tracking-[0.16em] text-white">
                          {service.tag}
                        </span>
                      </div>

                      <p className="mb-6 max-w-xl text-sm leading-7 text-white/50">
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