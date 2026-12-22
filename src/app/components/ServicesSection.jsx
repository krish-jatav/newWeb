
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Plus,
  Minus,
  BrainCircuit,
  Layers3,
  Smartphone,
  Glasses,
  GraduationCap,
  Sparkles,
  Palette,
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
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=85",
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
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=85",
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
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=600&q=85",
    tag: "APPLICATION DEVELOPMENT",
    href: "/services/app-development",
  },
  {
    id: "004",
    title: "AR / VR / MR Solutions",
    description:
      "Bring ideas to life through immersive experiences that transform how people interact, learn and connect with technology.",
    icon: Glasses,
    image:
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=600&q=85",
    tag: "IMMERSIVE TECHNOLOGY",
    href: "/services/ar-vr-mr",
  },
  {
    id: "005",
    title: "Digital Learning Solutions",
    description:
      "Empower modern learning with interactive platforms, e-learning experiences and engaging educational technologies.",
    icon: GraduationCap,
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=85",
    tag: "FUTURE OF LEARNING",
    href: "/services/digital-learning",
  },
  {
    id: "006",
    title: "UI/UX & Product Design",
    description:
      "Design meaningful digital experiences with user-focused interfaces, creative thinking and intuitive product journeys.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=85",
    tag: "CREATIVE EXPERIENCES",
    href: "/services/ui-ux-design",
  },
];

export default function ServicesSection() {
  const [activeService, setActiveService] = useState("001");

  const toggleService = (id) => {
    setActiveService((current) => (current === id ? null : id));
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#ffffff] px-10   "
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-4xl text-center">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex items-center justify-center gap-3"
          >
            <span className="h-2 w-2 rounded-full bg-[#F16B50]" />

            <span className="text-xs font-semibold tracking-[0.2em] text-[#77716D]">
              OUR EXPERTISE
            </span>

            <Sparkles size={15} className="text-[#F16B50]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Heading
              headingText="Solutions built for what's next."
              tag="h2"
              align="center"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#77716D] md:text-base"
          >
            We combine innovation, technology and creative thinking
            to build digital solutions that solve real-world
            challenges and create lasting impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link
              href="/services"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#202020] transition-colors hover:text-[#F16B50]"
            >
              Discover all services
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* Expandable Services */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          className="border-t border-[#202020]/15"
        >
          {services.map((service) => {
            const isOpen = activeService === service.id;
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className={`border-b border-[#202020]/15 transition-colors p-5 duration-300 ${
                  isOpen ? "bg-[#f6f6f6]" : "bg-white"
                }`}
              >
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.id}`}
                  className="group flex w-full items-center gap-4 py-7 text-left md:gap-10 md:py-8"
                >
                  {/* Number */}
                  <span
                    className={`w-10 shrink-0 text-sm font-semibold tracking-wide transition-colors duration-300 md:w-16 md:text-base ${
                      isOpen ? "text-[#F16B50]" : "text-[#999999]"
                    }`}
                  >
                    {service.id}
                  </span>

                  {/* Title */}
                  <span
                    className={`flex-1 text-lg font-semibold tracking-tight transition-colors duration-300 sm:text-xl md:text-2xl ${
                      isOpen
                        ? "text-[#F16B50]"
                        : "text-[#202020] group-hover:text-[#F16B50]"
                    }`}
                  >
                    {service.title}
                  </span>

                  {/* Plus / Minus */}
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 md:h-12 md:w-12 ${
                      isOpen
                        ? "rotate-180 border-[#F16B50] bg-[#F16B50] text-white"
                        : "border-[#202020]/20 text-[#202020] group-hover:border-[#F16B50] group-hover:text-[#F16B50]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={20} strokeWidth={1.5} />
                    ) : (
                      <Plus size={20} strokeWidth={1.5} />
                    )}
                  </span>
                </button>

                {/* Expandable Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`service-panel-${service.id}`}
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.4, ease: "easeInOut" },
                        opacity: { duration: 0.3 },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 pl-0 md:grid-cols-[180px_1fr] md:gap-9 md:pb-10 md:pl-24">

                        {/* Small Image */}
                        <div className="relative h-40 overflow-hidden rounded-xl sm:h-48 md:h-32">
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          />
                        </div>

                        {/* Description */}
                        <div className="flex flex-col items-start justify-center">
                          <div className="mb-3 flex items-center gap-2">
                            <Icon
                              size={17}
                              className="text-[#F16B50]"
                              strokeWidth={1.8}
                            />
                            <span className="text-[10px] font-bold tracking-[0.18em] text-[#F16B50]">
                              {service.tag}
                            </span>
                          </div>

                          <p className="max-w-2xl text-sm leading-7 text-[#292827] md:text-base">
                            {service.description}
                          </p>

                          <Link
                            href={service.href}
                            className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#202020] transition-colors hover:text-[#F16B50]"
                          >
                            Explore Service
                            <ArrowUpRight
                              size={17}
                              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
