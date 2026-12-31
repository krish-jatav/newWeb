
"use client";


import OurCompany from "../components/OurCompany";
import CTASection from "../components/CtaSection";
import ContactForm from "../components/ContactForm";
import CompanyTimeline from "../components/CompanyTimeLine";
import Stats from "../components/about/Stats";
import Heading from "../components/Heading";
import WhyChooseSection from "../components/about/WhyChoose";
import Testimonials from "../components/Testimonials";
import OurMission from "../components/OurMission";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <main className="overflow-hidden bg-[#f3f2ee]">

      {/* About Hero */}
      

<section className="relative flex md:min-h-[100vh] items-center justify-center overflow-hidden bg-[#111]">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    alt="About Amayra Studios"
    className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
  />

  {/* Cinematic Overlays */}
  <div className="absolute inset-0 bg-black/90" />
  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/75" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />

  {/* Decorative Glow */}
  <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a0d305]/10 blur-[120px]" />

  {/* Decorative Lines */}
  <div className="absolute inset-x-8 top-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />
  <div className="absolute inset-x-8 bottom-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />

  {/* Hero Content */}
  <motion.div
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8"
  >

    {/* Eyebrow */}
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="mb-8 flex items-center gap-3"
    >
      <span className="h-px w-8 bg-[#a0d305]" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-xs">
        Get to Know Us — Amayra Studios
      </span>
      <span className="h-px w-8 bg-[#a0d305]" />
    </motion.div>

    {/* Heading */}
    <Heading
      headingText="About Us"
      color="light"
      align="center"
    />

    {/* Main Title */}
    <h1 className="mt-6 max-w-4xl text-2xl font-semibold leading-[1.15] tracking-[-0.05em] text-white sm:text-5xl md:text-5xl">
      Creativity meets technology.
      <span className="block text-white/55">
        Ideas become{" "}
        <span className="text-[#a0d305]">impact.</span>
      </span>
    </h1>

    {/* Description */}
    <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
      At Amayra Studios, we combine creative thinking,
      innovative technology and strategic execution to
      build meaningful digital experiences that move
      businesses forward.
    </p>

    {/* Bottom Caption */}
    <div className="mt-14 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/40 sm:text-[10px]">
      <span>Creative Thinking</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Smart Technology</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Meaningful Impact</span>
    </div>

  </motion.div>
</section>



      {/* Company Introduction */}
        <OurCompany />

      {/* Company Stats */}
        {/* <Stats /> */}

      {/* Mission & Vision */}
        <OurMission />

      {/* Group of Companies */}
      {/* <section className="py-16 md:py-20">
        <GroupOfCompanies />
      </section> */}

      {/* Company Timeline */}
        <CompanyTimeline />

      {/* Why Choose Us */}
        <WhyChooseSection />

      {/* Testimonials */}
        {/* <Testimonials /> */}

      {/* Call To Action */}
        {/* <CTASection /> */}

      {/* Contact */}
        {/* <ContactForm /> */}

    </main>
  );
}
