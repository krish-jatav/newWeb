"use client"

import { FaCheckCircle, FaArrowRight } from "react-icons/fa";
import { servicesData } from "../data/Data";
import { Button } from "../components/Button";
import { GoArrowRight, GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import Heading from "../components/Heading";
import CTASection from "../components/CtaSection";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import { useState } from "react";

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(0);

  return (
    <div>
      {/* Hero Section */}
      <div className="relative w-full">
        <img
          src="https://images.unsplash.com/photo-1558513342-5e0e2786170f?q=80&w=2030&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Products Hero"
          className="inset-0 w-full min-h-[50vh] max-h-[60vh] max-md:h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#000000c0] bg-opacity-10" />
        <div className="absolute inset-0 text-[#FFF] flex flex-col items-center justify-center text-center px-4 md:px-16">
          <Heading headingText="Explore Our Services"></Heading>
          <p className="max-w-xl text-gray-300 pt-2">
            Explore Yaazhtron's expert services in fabrication, GMP vessels, custom upgrades, and design support tailored for industrial excellence.
          </p>
        </div>
      </div>

      {/* Services Introduction */}
      <div className="flex w-full flex-col gap-10 justify-center items-center mt-10">
        <p className="text-para text-center text-xl md:text-2xl">
          We specialize in stainless steel fabrication, equipment design, installation, and maintenance.
        </p>
        <Link href="/contact">
          <Button 
            label="Start A Project" 
            className="flex justify-center items-center gap-2 bg-primary-2 text-white" 
            icon={<GoArrowUpRight />}
          />
        </Link>
      </div>

      {/* Services Section - Redesigned */}
      <div className="md:px-20 py-16">
        {/* Tab Navigation for Mobile/Tablet */}
        <div className="lg:hidden mb-8">
          <div className="flex flex-wrap gap-2 items-center justify-center">
            {servicesData.map((service, index) => (
              <button
                key={service.id}
                onClick={() => setActiveService(index)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeService === index
                    ? 'bg-primary-2 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop: All Services Visible */}
        <div className="hidden lg:block space-y-20">
          {servicesData.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Mobile/Tablet: Active Service Only */}
        <div className="lg:hidden">
          <ServiceCard 
            service={servicesData[activeService]} 
            index={activeService} 
            isMobile={true}
          />
        </div>
      </div>

      <Testimonials />
      <CTASection />
      <ContactForm />
    </div>
  );
}

// Service Card Component
function ServiceCard({ service, index, isMobile = false }) {
  const [showAllPoints, setShowAllPoints] = useState(false);
  const [expandedDescription, setExpandedDescription] = useState(false);
  
  // For lengthy content, show only first 3 points initially
  const visiblePoints = showAllPoints ? service.points : service.points.slice(0, 3);
  const hasMorePoints = service.points.length > 3;
  
  // For lengthy descriptions, truncate if needed
  const isLongDescription = service.description.length > 200;
  const displayDescription = expandedDescription || !isLongDescription 
    ? service.description 
    : service.description.substring(0, 200) + "...";

  return (
    <div className={`group ${isMobile ? '' : 'hover:bg-gray-50'} transition-all duration-300 p-6 rounded-xl`}>
      <div className={`flex flex-col items-start ${
        service.reverse && !isMobile ? "lg:flex-row-reverse" : "lg:flex-row"
      } items-center gap-8`}>
        
        <div className="w-full lg:w-1/2">
          <div className="relative lg:h-[400px] h-full rounded-xl overflow-hidden shadow group-hover:shadow-xl transition-shadow">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-6">
          {/* Header */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-2 text-white flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              <h2 className="text-lg lg:text-3xl font-bold text-gray-800">
                {service.title}
              </h2>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <p className="text-gray-600 text-justify leading-relaxed">
              {displayDescription}
            </p>
            {isLongDescription && (
              <button
                onClick={() => setExpandedDescription(!expandedDescription)}
                className="text-primary-2 hover:text-primary-1 font-medium text-sm flex items-center gap-1 transition-colors"
              >
                {expandedDescription ? "Show Less" : "Read More"}
                <FaArrowRight className={`w-3 h-3 transform transition-transform ${
                  expandedDescription ? "rotate-90" : ""
                }`} />
              </button>
            )}
          </div>

          {/* Features List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              {/* <FaCheckCircle className="text-primary-2" /> */}
              Key Features
              
            </h3>
            
            <div className="space-y-2">
              {visiblePoints.map((feature, i) => (
                <div 
                  key={i} 
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-white transition-colors"
                >
                  <FaCheckCircle className="h-4 w-4 text-primary-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                  <p></p>
                </div>
              ))}
            </div>

            {hasMorePoints && (
              <button
                onClick={() => setShowAllPoints(!showAllPoints)}
                className="text-primary-2 hover:text-primary-1 font-medium text-sm flex items-center gap-2 mt-3 transition-colors"
              >
                {showAllPoints ? "Show Less" : `Show ${service.points.length - 3} More Features`}
                <FaArrowRight className={`w-3 h-3 transform transition-transform ${
                  showAllPoints ? "rotate-90" : ""
                }`} />
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}