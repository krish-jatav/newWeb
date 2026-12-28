"use client";
import Button from "../components/Button";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Sparkles,
  BrainCircuit,
  Code2,
  Smartphone,
  Layers3,
  GraduationCap,
} from "lucide-react";

import Link from "next/link";
import Heading from "../components/Heading";

const servicesData = [
  {
    id: "01",
    slug: "ai-intelligent-solutions",
    title: "AI & Intelligent Solutions",
    subtitle: "Smarter technology. Better possibilities.",
    description:
      "We help businesses unlock the power of artificial intelligence through intelligent automation, AI-powered applications, and data-driven solutions. From streamlining operations to building smarter digital experiences, we turn complex challenges into practical innovations.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    icon: BrainCircuit,
    points: [
      "AI-powered applications and integrations",
      "Intelligent workflow automation",
      "Machine learning solutions",
      "AI chatbots and virtual assistants",
      "Data-driven insights and analytics",
    ],
    color: "#F16B50",
  },
  {
    id: "02",
    slug: "software-enterprise-saas",
    title: "Software, Enterprise & SaaS",
    subtitle: "Powerful software built for growth.",
    description:
      "We design and develop scalable software solutions that simplify business operations and support long-term growth. From custom enterprise platforms to SaaS products, we create reliable digital systems tailored to your business requirements.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop",
    icon: Code2,
    points: [
      "Custom software development",
      "Enterprise application solutions",
      "SaaS product development",
      "API development and integration",
      "Software optimization and maintenance",
    ],
    color: "#8873C9",
  },
  {
    id: "03",
    slug: "app-development",
    title: "Web & Mobile App Development",
    subtitle: "Digital experiences that make an impact.",
    description:
      "We build modern, responsive, and user-focused websites and mobile applications that connect businesses with their audiences. Our approach combines thoughtful design, clean development, and seamless functionality to deliver engaging digital experiences.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    icon: Smartphone,
    points: [
      "Custom website development",
      "Responsive web applications",
      "Android and iOS applications",
      "UI/UX design and development",
      "Performance and user experience optimization",
    ],
    color: "#478B70",
  },
  {
    id: "04",
    slug: "ar-vr-mr",
    title: "AR / VR / MR Solutions",
    subtitle: "Bringing imagination into reality.",
    description:
      "We create immersive experiences that bring digital and physical environments together. Using augmented, virtual, and mixed reality technologies, we help businesses communicate ideas, showcase products, and engage audiences in new ways.",
    image:
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1200&auto=format&fit=crop",
    icon: Layers3,
    points: [
      "Augmented reality experiences",
      "Virtual reality applications",
      "Mixed reality solutions",
      "Interactive 3D environments",
      "Immersive product demonstrations",
    ],
    color: "#5686B7",
  },
  {
    id: "05",
    slug: "digital-learning",
    title: "Digital Learning Solutions",
    subtitle: "Transforming the way people learn.",
    description:
      "We develop engaging digital learning experiences that make education and training more accessible, interactive, and effective. Our solutions help educational institutions and organizations deliver meaningful learning experiences through technology.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    icon: GraduationCap,
    points: [
      "E-learning platform development",
      "Interactive digital learning experiences",
      "Learning management systems",
      "Educational web applications",
      "Digital training and assessment solutions",
    ],
    color: "#BB863A",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-[#F8F7F2]">

      {/* ================= HERO ================= */}
      <section className="relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-[#EEECE5] md:min-h-[75vh]">

        <img
          src="/image_19.jpg"
          alt="Amayara Studios creative technology services"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Light image overlay */}
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#070707]" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-24 text-center md:px-10"
        >
          <span className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#F16B50]/20 bg-white/70 px-5 py-2.5 text-xs font-bold tracking-[0.2em] text-[#F16B50] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
            WHAT WE DO
            <Sparkles size={15} />
          </span>

          <Heading headingText="Our Services" />

          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-[#f0eded] sm:text-5xl md:text-6xl">
            Ideas into innovation.
            <span className="block text-[#F16B50]">
              Technology into impact.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#666] md:text-base">
            From intelligent solutions to immersive digital experiences,
            we combine creativity, strategy, and technology to help
            businesses build what comes next.
          </p>

          <Link
            href="#services"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F16B50] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#F16B50]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#e65d43]"
          >
            Explore Our Services
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>
      </section>

   

      {/* ================= SERVICES ================= */}
      <section
        id="services"
        className="px-5 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl">

          {/* Section Heading */}
          <div className=" text-center ">

            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F16B50]/10 px-5 py-2 text-xs font-bold tracking-[0.18em] text-[#F16B50]">
              <Sparkles size={14} />
              WHAT WE OFFER
            </span>

            <h2 className="text-3xl font-semibold tracking-tight text-[#252525] md:text-5xl">
              Solutions designed for
              <span className="text-[#F16B50]"> tomorrow.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#777] md:text-base">
              Explore our range of digital services designed to
              transform ideas into meaningful business outcomes.
            </p>

          </div>

          {/* Service Cards */}
          <div className="">

            {servicesData.map((service, index) => {

              const Icon = service.icon;
              const reverse = index % 2 !== 0;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="group relative overflow-hidden  p-3  transition-all duration-500 hover:-translate-y-1  sm:p-5 lg:p-6"
                >

                  <div
                    className={`grid items-center gap-7 lg:grid-cols-2 lg:gap-5 ${
                      reverse
                        ? "lg:[&>*:first-child]:order-2"
                        : ""
                    }`}
                  >

                    {/* IMAGE */}
                    <div className="relative min-h-[280px] overflow-hidden rounded-[26px] sm:min-h-[380px] lg:min-h-[460px]">

                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full rounded-[26px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Image Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      {/* Service Icon */}
                      <div
                        className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/50 bg-white/90 shadow-lg backdrop-blur-md"
                        style={{ color: service.color }}
                      >
                        <Icon size={25} />
                      </div>

                      {/* Service Number */}
                      <span className="absolute bottom-4 left-6 text-7xl font-bold tracking-tighter text-white/60 md:text-8xl">
                        {service.id}
                      </span>

                      {/* Image Label */}
                      <div className="absolute bottom-6 right-5 rounded-full border border-white/40 bg-white/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                        Our Expertise
                      </div>

                    </div>

                    {/* CONTENT */}
                    <div className="flex flex-col justify-center px-3 py-6 sm:px-5 lg:px-7 lg:py-10">

                      {/* Service Label */}
                      <div className="mb-6 flex items-center gap-3">
                        <span
                          className="h-[3px] w-9 rounded-full"
                          style={{ backgroundColor: service.color }}
                        />

                        <span
                          className="text-xs font-bold tracking-[0.18em]"
                          style={{ color: service.color }}
                        >
                          SERVICE {service.id}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-semibold leading-tight tracking-tight text-[#252525] sm:text-3xl lg:text-[38px]">
                        {service.title}
                      </h3>

                      {/* Subtitle */}
                      <p
                        className="mt-4 text-sm font-semibold md:text-base"
                        style={{ color: service.color }}
                      >
                        {service.subtitle}
                      </p>

                      {/* Description */}
                      <p className="mt-5 text-sm leading-8 text-[#777] md:text-[15px]">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="mt-8">

                        <h4 className="mb-5 text-xs font-bold tracking-[0.15em] text-[#333]">
                          WHAT WE DELIVER
                        </h4>

                        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">

                          {service.points.map((point, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3"
                            >

                              <span
                                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                                style={{
                                  backgroundColor: `${service.color}18`,
                                  color: service.color,
                                }}
                              >
                                <Check size={12} strokeWidth={3} />
                              </span>

                              <span className="text-xs leading-6 text-[#666] md:text-sm">
                                {point}
                              </span>

                            </div>
                          ))}

                        </div>
                      </div>

                      {/* CTA */}
                    <Button
  href={`/services/${service.slug}`}
  variant="primary"
  size="md"
  className="mt-9"
  style={{ backgroundColor: service.color }}
>
  Explore Service
</Button>

                    </div>
                  </div>
                </motion.article>
              );
            })}

          </div>
        </div>
      </section>


    </main>
  );
}