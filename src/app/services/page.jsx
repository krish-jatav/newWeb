
"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  BrainCircuit,
  Code2,
  Smartphone,
  Layers3,
   Palette,
} from "lucide-react";

import Link from "next/link";
import Button from "../components/Button";


const servicesList = [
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
  },
  {
    id: "03",
    slug: "app-development",
    title: "Web & Mobile App Development",
    subtitle: "Digital experiences that make an impact.",
    description:
      "We build modern, responsive websites and mobile applications that connect businesses with their audiences through thoughtful design, clean development, and seamless functionality.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    icon: Smartphone,
    points: [
      "Custom website development",
      "Responsive web applications",
      "Android and iOS applications",
      "Frontend and backend development",
      "Performance optimization",
    ],
  },
  {
    id: "04",
    slug: "immersive-digital-learning",
    title: "Immersive Technology & Digital Learning",
    subtitle: "Learning and experiences beyond boundaries.",
    description:
      "We combine immersive technologies and digital education to create interactive experiences that transform how people learn, train, explore, and interact with digital environments. From AR, VR and MR applications to modern e-learning platforms, we bring innovative learning experiences to life.",
    image:
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1200&auto=format&fit=crop",
    icon: Layers3,
    points: [
      "Augmented Reality experiences",
      "Virtual and Mixed Reality solutions",
      "Interactive 3D environments",
      "Learning Management Systems",
      "E-learning platforms and digital courses",
      "Virtual training simulations",
      "Gamified learning experiences",
      "Interactive educational applications",
    ],
  },
  {
    id: "05",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    subtitle: "Thoughtful design. Meaningful experiences.",
    description:
      "We design intuitive, engaging, and visually refined digital experiences that put users first. By combining research, creativity, and usability, we transform complex ideas into seamless interfaces that connect people with technology.",
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=1200&auto=format&fit=crop",
    icon: Palette,
    points: [
      "User research and experience strategy",
      "Website and application UI design",
      "Wireframing and interactive prototyping",
      "User journey and information architecture",
      "Design systems and component libraries",
      "Responsive interface design",
      "Usability testing",
      "Visual and interaction design",
    ],
  },
];



export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-[#F8F7F2]">

      {/* HERO SECTION */}
      





<section className="relative flex md:h-screen items-center justify-center overflow-hidden bg-[#111]">

  {/* Background Image */}
  <img
    src="/services-bg.jpg"
    alt="Amayra Studios creative digital experiences"
    className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
  />

  {/* Cinematic Overlays */}
  <div className="absolute inset-0 bg-black/45" />
  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/70" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

  {/* Decorative Glow */}
  <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a3dd1c]/10 blur-[120px]" />

  {/* Decorative Lines */}
  <div className="absolute inset-x-8 top-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />
  <div className="absolute inset-x-8 bottom-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />

  {/* Main Content */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 py-24 text-center sm:px-8"
  >

    {/* Eyebrow */}
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="mb-8 flex items-center gap-3"
    >
      <span className="h-px w-8 bg-[#a3dd1c]" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-xs">
        Amayra Studios — Our Expertise
      </span>
      <span className="h-px w-8 bg-[#a3dd1c]" />
    </motion.div>

    {/* Heading */}
    <h1 className="max-w-4xl text-2xl font-semibold leading-[1.15] tracking-[-0.05em] text-white sm:text-5xl md:text-5xl">
      We create
      <span className="block text-white/55">
        digital experiences
      </span>
      that make an <span className="text-[#a0d305]">impact.</span>
    </h1>

    {/* Description */}
    <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
      Combining creative thinking, intelligent technology and
      purposeful design to transform ambitious ideas into
      meaningful digital experiences.
    </p>

  

    {/* Bottom Caption */}
    <div className="mt-14 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/40 sm:text-[10px]">
      <span>Creativity</span>
      <span className="h-1 w-1 rounded-full bg-[#a3dd1c]" />
      <span>Technology</span>
      <span className="h-1 w-1 rounded-full bg-[#a3dd1c]" />
      <span>Innovation</span>
    </div>

  </motion.div>
</section>







      {/* SERVICES SECTION */}
      <section
        id="services"
        className="relative px-5 md:px-10 py-10 "
      >
        <div className="mx-auto w-full">

          {/* SECTION HEADING */}
          {/* <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto mb-10 max-w-3xl text-center"
          >
            <div className="mb-5 flex items-center justify-center gap-2">
              <Sparkles size={14} className="text-[#202020]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#77716D] sm:text-xs">
                What We Offer
              </span>
            </div>

            <Heading
              headingText="Solutions designed for tomorrow."
              tag="h2"
              align="center"
            />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#77716D] sm:text-base">
              Explore our range of digital services designed to
              transform ideas into meaningful business outcomes.
            </p>
          </motion.div> */}

          {/* SERVICES LIST */}
          <div className="space-y-5">

            {servicesList.map((service, index) => {
              const Icon = service.icon;
              const reverse = index % 2 !== 0;

              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group"
                >
                  <div
                    className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-10 ${
                      reverse ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >

                    {/* IMAGE */}
                    <div className="relative">
                      <div className="group/image relative h-[380px] overflow-hidden rounded-2xl bg-[#EAE8E2] sm:h-[380px] lg:h-[580px] lg:rounded-[28px]">
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover/image:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                        {/* Icon */}
                        <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-xl sm:left-7 sm:top-7 sm:h-14 sm:w-14 sm:rounded-2xl">
                          <Icon size={25} strokeWidth={1.6} />
                        </div>

                        {/* Number */}
                        <span className="absolute bottom-4 left-5 text-7xl font-semibold tracking-[-0.08em] text-white/75 sm:bottom-6 sm:left-7 sm:text-8xl">
                          {service.id}
                        </span>

                        {/* Image Label */}
                        <span className="absolute bottom-6 right-5 rounded-full border border-white/25 bg-black/20 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.15em] text-white backdrop-blur-md sm:right-7">
                          Our Expertise
                        </span>
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="flex flex-col justify-center px-1 py-2 sm:px-4 lg:px-2 lg:py-8">

                      {/* Label */}
                      <div className="mb-5 flex items-center gap-3">
                        <span className="h-px w-9 bg-[#202020]" />

                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#77716D]">
                          Service {service.id}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="max-w-xl text-[clamp(1.9rem,3.5vw,3rem)] font-semibold leading-[1.12] tracking-[-0.055em] text-[#202020]">
                        {service.title}
                      </h3>

                      {/* Subtitle */}
                      <p className="mt-4 text-sm font-semibold text-[#202020] sm:text-base">
                        {service.subtitle}
                      </p>

                      {/* Description */}
                      <p className="mt-5 max-w-xl text-sm leading-8 text-[#77716D] sm:text-[15px]">
                        {service.description}
                      </p>

                      {/* FEATURES */}
                      <div className="mt-8 border-t border-black/[0.08] pt-6">
                        <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#202020]">
                          What We Deliver
                        </h4>

                        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                          {service.points.map((point, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#202020]">
                                <Check size={11} strokeWidth={2.5} />
                              </span>

                              <span className="text-xs leading-6 text-[#77716D] sm:text-sm">
                                {point}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="mt-8 flex flex-wrap items-center gap-5">
                        <Button
                          href={`/services/${service.slug}`}
                          variant="primary"
                          size="md"
                          className="!rounded-full !bg-[#202020] !text-white transition-all duration-300 hover:!bg-[#444444]"
                        >
                          Explore Service
                        </Button>

                        <Link
                          href={`/services/${service.slug}`}
                          aria-label={`Learn more about ${service.title}`}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-[#202020] transition-all duration-300 hover:-translate-y-1 hover:bg-[#202020] hover:text-white"
                        >
                          <ArrowUpRight size={19} />
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Separator */}
                  {index !== servicesList.length - 1 && (
                    <div className="mt-10 h-px bg-black/[0.07]" />
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
}
