
"use client";

import Image from "next/image";

import OurCompany from "../components/OurCompany";
import CTASection from "../components/CtaSection";
import ContactForm from "../components/ContactForm";
import CompanyTimeline from "../components/CompanyTimeLine";
import Stats from "../components/about/Stats";
import Heading from "../components/Heading";
import WhyChooseSection from "../components/about/WhyChoose";
import Testimonials from "../components/Testimonials";
import OurMission from "../components/OurMission";

export default function AboutSection() {
  return (
    <main className="overflow-hidden bg-[#F8F7F2]">

      {/* About Hero */}
      
<section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-[#110f0f]">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    alt="About Amayara Studios"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#000000d8]" />

  {/* Hero Content */}
  <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 text-center md:px-10">

    <span className="mb-6 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-[#F16B50]">
      <span className="h-2 w-2 rounded-full bg-[#F16B50]" />
      GET TO KNOW US
    </span>

    <Heading headingText="About Us" />

    <h1 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-4xl">
      Creativity meets technology.
      <span className="block text-[#F16B50]">
        Ideas become impact.
      </span>
    </h1>

    <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
      At Amayara Studios, we combine creative thinking,
      innovative technology and strategic execution to
      build meaningful digital experiences that move
      businesses forward.
    </p>

    <div className="mx-auto mt-8 h-[3px] w-16 rounded-full bg-[#F16B50]" />

  </div>
</section>


      {/* Company Introduction */}
        <OurCompany />

      {/* Company Stats */}
        <Stats />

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
        <Testimonials />

      {/* Call To Action */}
        <CTASection />

      {/* Contact */}
        <ContactForm />

    </main>
  );
}
