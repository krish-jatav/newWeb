
"use client";
import React, { useState } from 'react';
import { Building2, Users, Target, ArrowRight, Globe, Award, Zap } from 'lucide-react';
import Heading from '../Heading';



// Hero Section with Stats


// Modern Company Card
const CompanyCard = ({ company, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  
  return (
    <div 
      className="group relative bg-white rounded-3xl shadow hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      
      <div className="relative p-6">
       <div className='flex gap-5 items-center'>
         <div className="flex items-center w-full  justify-between mb-6">
  <div className='flex items-center gap-5 w-full bg-[#F8F8F8] p-3 rounded-3xl'>
         <div className="flex">
            <div className={`p- rounded-2xl h-15 w-15 md:h-20 md:w-20 bg-white shadow transform group-hover:scale-110 transition-transform duration-300`}>
  <img src={company.logo} alt="logo" className=" h-full w-full object-contain" />
</div>
        </div>
      <div>
       <h3 className="text-xs md:text-lg font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
            {company.title}
          </h3>
      </div>
       </div>
    
        </div>
        
       
       </div>
        
        <p className="text-gray-600 text-justify text-sm mb-6">
          {company.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {company.tags?.map((tag, tagIndex) => (
            <span key={tagIndex} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// Partnership Card with Enhanced Design
const PartnershipCard = ({ partner, index }) => (
  <div className=" bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden">
    <div className="relative p-6">
      <div className="flex items-center mb-4">
       <div className='flex items-center gap-5 w-full bg-[#F8F8F8] p-3 rounded-3xl'>
         <div className="flex">
            <div className={`p- rounded-2xl h-15 w-15 md:h-20 md:w-20 bg-white shadow transform group-hover:scale-110 transition-transform duration-300`}>
  <img src={partner.logo} alt="logo" className=" h-full w-full object-contain" />
</div>
        </div>
        <div className="flex">
          <h3 className="text-xs md:text-lg font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
            {partner.title}
          </h3>
          {/* {partner.certification && (
            <div className="flex items-center space-x-2 mb-2">
              <Award className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-600 font-medium">{partner.certification}</span>
            </div>
          )} */}
        </div>
       </div>
      </div>
      
      <p className="text-gray-600 leading-relaxed text-sm">
        {partner.description}
      </p>
      
      {partner.specialties && (
        <div className="mt-4 flex flex-wrap gap-1">
          {partner.specialties.map((specialty, i) => (
            <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-xs font-medium">
              {specialty}
            </span>
          ))}
        </div>
      )}
    </div>
  </div>
);

// Section Header with Animation


// Main Component
const GroupOfCompanies = () => {
  const companies = [
    {
      title: "Yaazhtron Engineering Solutions",
      logo:"/yaazhtronicon.png",
      description: "Leading experts in precision stainless steel and copper fabrication, serving biopharma, distillation, food processing, and specialty industries with custom-engineered, high-performance process equipment solutions.",
      gradient: "from-blue-500 to-cyan-500",
      type: "engineering",
      tags: ["Stainless Steel", "Copper Fabrication", "Biopharma", "Food Processing"]
    },
    {
      title: "Creative Engineering Solutions",
      logo:"/cess.png",
      description: "Your trusted industrial partner delivering comprehensive on-site fabrication, subcontracting, and plant maintenance services. We also specialize in trading premium welding consumables, industrial machinery, and essential plant supplies.",
      gradient: "from-purple-500 to-pink-500",
      type: "creative",
      tags: ["On-site Fabrication", "Industrial Trading", "Plant Services", "Welding"]
    },
    {
      title: "Taste Traverse LLP",
      logo:"/taste.png",
      description: "Revolutionary food innovation division creating premium packaged foods, ready-to-eat meals, specialty ingredients, and kitchen essentials. Committed to delivering exceptional flavor, freshness, and sustainability across multiple market sectors.",
      gradient: "from-orange-500 to-red-500",
      type: "food",
      tags: ["Food Innovation", "Ready-to-eat", "Sustainability", "Culinary Excellence"]
    }
  ];

  const partnerships = [
    {
      logo: "/sieco.png",
      title: "Sieco Engineers Pvt. Ltd.",
      certification: "ISO 9001:2008 Certified",
      description: "Three decades of engineering excellence delivering comprehensive concept-to-commissioning services for industrial process plant equipment on a complete turnkey basis.",
      specialties: ["Turnkey Solutions", "Process Equipment", "30+ Years Experience"]
    },
    {
      logo: "/sarvatek.avif",
      title: "Sarvatek Engineering",
      description: "Premier U.S.-based engineering firm specializing in advanced bioprocess hardware including bioreactors, storage tanks, and modular processing systems. ASME/AISC-compliant fabrication for biomanufacturing and clean-tech industries.",
      specialties: ["Bioprocess Hardware", "ASME Compliant", "Clean-tech Solutions"]
    },
    {
      logo: "/sasthan.png",
      title: "Sasthan Engineers",
      certification: "ISO 9001:2008 Certified",
      description: "Specialized manufacturing of precision process control application products including industrial gauges and strainers for mining, pharmaceuticals, oil & gas, and diverse industrial sectors.",
      specialties: ["Process Control", "Industrial Gauges", "Multi-industry"]
    }
  ];

  return (
    <div className=" flex flex-col gap-10 px-5  md:px-20 py-10  ">
        
      {/* Companies Section */}
      <div className="bg-[#F8F8F8] rounded-3xl md:p-5">

             <div className='flex justify-center items-center flex-col py-5'>
            <Heading headingText="Group Of Companies"></Heading>
          <p className=" max-w-2xl text-gray-600 pt-5  text-center ">
        {/* At the heart of innovation and execution, our Group of Companies unites engineering
precision, industrial support, and culinary creativity under a single mission — to deliver
excellence across a diverse spectrum of industries. */}
          </p>
     </div>
        
        <div className=" px-6  ">
       
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {companies.map((company, index) => (
              <CompanyCard key={index} company={company} index={index} />
            ))}
          </div>
        </div>
      </div>
      
      {/* Partnerships Section */}
    <div className='bg-[#F8F8F8] rounded-3xl md:p-5 '>
          <div className="">
        <div className="px-6 py-5">
               <div className='flex justify-center items-center flex-col mb-10'>
            <Heading  headingText="Strategic Partnership And Joint Venture"></Heading>
          {/* <p className=" max-w-xl text-gray-600 pt-4 text-center ">
         Innovative industrial solutions powered by advanced fabrication 
          </p> */}
     </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnerships.map((partner, index) => (
              <PartnershipCard key={index} partner={partner} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
      
    </div>
  );
};

export default GroupOfCompanies;