"use client";

import React, { useState } from 'react';
import { 
  Building2, 
  Factory, 
  ChefHat, 
  Cog, 
  Award,
  Users,
  ArrowRight,
  CheckCircle,
  Wrench,
  Zap,
  Star,
  Globe
} from 'lucide-react';

const GroupOfCompanies = () => {
  const [activeCompany, setActiveCompany] = useState(0);

  const companies = [
    {
      name: "Yaazhtron Engineering Solutions",
      icon: <Factory className="w-8 h-8" />,
      specialty: "Stainless Steel & Copper Fabrication",
      description: "Experts in stainless steel and copper fabrication for biopharma, distillation, food, and specialty industries—trusted for custom, high-performance process equipment",
      industries: ["Biopharma", "Distillation", "Food Processing", "Specialty Industries"],
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      name: "Taste Traverse LLP",
      icon: <ChefHat className="w-8 h-8" />,
      specialty: "Food Innovation Division",
      description: "Our food innovation division delivering packaged foods, ready-to-eat meals, ingredients, and kitchen essentials. Serving households, restaurants, and food service providers, with a focus on flavor, freshness, sustainability—and real-world culinary applications across multiple sectors",
      industries: ["Packaged Foods", "Ready-to-Eat Meals", "Restaurant Supply", "Food Service"],
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      name: "Sieco Engineers Pvt. Ltd.",
      icon: <Award className="w-8 h-8" />,
      specialty: "ISO 9001:2008 Certified - 30+ Years Experience",
      description: "An ISO 9001:2008 certified company with over 30 years of experience, offering concept-to-commissioning services for process plant equipment on a turnkey basis.",
      industries: ["Process Plants", "Turnkey Solutions", "Equipment Design", "Commissioning"],
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200"
    },
    {
      name: "Creative Engineering Solutions",
      icon: <Cog className="w-8 h-8" />,
      specialty: "Process Control Applications",
      description: "An ISO 9001:2008 certified organization, manufacturing process control application products like valves and strainers, catering to industries such as mining, pharmaceuticals, oil & gas, and more",
      industries: ["Mining", "Pharmaceuticals", "Oil & Gas", "Process Control"],
      color: "from-purple-500 to-violet-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      name: "Industrial Services Division",
      icon: <Wrench className="w-8 h-8" />,
      specialty: "On-Site Services & Trading",
      description: "Your dependable industrial partner for on-site fabrication, subcontracting, and plant services. Also engaged in trading of welding consumables, machines, power tools",
      industries: ["On-Site Fabrication", "Subcontracting", "Welding Consumables", "Power Tools"],
      color: "from-gray-500 to-slate-600",
      bgColor: "bg-gray-50",
      borderColor: "border-gray-200"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Building2 className="w-10 h-10 text-blue-600 mr-4" />
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
              GROUP OF{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                COMPANIES
              </span>
            </h2>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8"></div>
          
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
            <Globe className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
            <p className="text-lg md:text-xl leading-relaxed">
              At the heart of <span className="text-yellow-300 font-semibold">innovation and execution</span>, our Group of Companies unites 
              <span className="text-blue-200 font-semibold"> engineering precision</span>, 
              <span className="text-green-200 font-semibold"> industrial support</span>, and 
              <span className="text-orange-200 font-semibold"> culinary creativity</span> under a single mission — 
              to deliver <span className="text-yellow-300 font-bold">excellence across a diverse spectrum of industries</span>.
            </p>
          </div>
        </div>

        {/* Companies Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {companies.map((company, index) => (
            <button
              key={index}
              onClick={() => setActiveCompany(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCompany === index
                  ? `bg-gradient-to-r ${company.color} text-white shadow-lg scale-105`
                  : 'bg-white text-gray-600 hover:text-gray-900 shadow-md hover:shadow-lg border border-gray-200'
              }`}
            >
              {company.name.split(' ')[0]} {company.name.includes('LLP') ? 'LLP' : company.name.includes('Ltd') ? 'Ltd.' : company.name.includes('Division') ? 'Division' : ''}
            </button>
          ))}
        </div>

        {/* Active Company Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Main Company Card */}
          <div className="lg:col-span-2">
            <div className={`${companies[activeCompany].bgColor} ${companies[activeCompany].borderColor} border-2 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500`}>
              <div className="flex items-start mb-6">
                <div className={`p-4 bg-gradient-to-r ${companies[activeCompany].color} rounded-xl text-white mr-6 shadow-lg`}>
                  {companies[activeCompany].icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {companies[activeCompany].name}
                  </h3>
                  <div className={`inline-block px-4 py-2 bg-gradient-to-r ${companies[activeCompany].color} text-white rounded-full text-sm font-medium mb-4`}>
                    {companies[activeCompany].specialty}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {companies[activeCompany].description}
              </p>
              
              <div className="flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors cursor-pointer">
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </div>

          {/* Industries Served */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
            <div className="flex items-center mb-6">
              <Star className="w-6 h-6 text-yellow-500 mr-3" />
              <h4 className="text-xl font-bold text-gray-900">Industries Served</h4>
            </div>
            
            <div className="space-y-3">
              {companies[activeCompany].industries.map((industry, index) => (
                <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Company Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {companies.slice(0, 3).map((company, index) => (
            <div
              key={index}
              className={`${company.bgColor} border-2 ${company.borderColor} rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer`}
              onClick={() => setActiveCompany(index)}
            >
              <div className={`p-3 bg-gradient-to-r ${company.color} rounded-lg text-white w-fit mb-4`}>
                {company.icon}
              </div>
              <h4 className="font-bold text-gray-900 mb-2 text-lg">
                {company.name}
              </h4>
              <p className="text-gray-600 text-sm">
                {company.specialty}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <Users className="w-8 h-8 mx-auto mb-3 text-blue-300" />
              <div className="text-3xl font-bold text-blue-300 mb-1">5+</div>
              <div className="text-sm text-gray-300">Companies</div>
            </div>
            <div className="text-white">
              <Award className="w-8 h-8 mx-auto mb-3 text-emerald-300" />
              <div className="text-3xl font-bold text-emerald-300 mb-1">30+</div>
              <div className="text-sm text-gray-300">Years Experience</div>
            </div>
            <div className="text-white">
              <Zap className="w-8 h-8 mx-auto mb-3 text-yellow-300" />
              <div className="text-3xl font-bold text-yellow-300 mb-1">ISO</div>
              <div className="text-sm text-gray-300">Certified</div>
            </div>
            <div className="text-white">
              <Globe className="w-8 h-8 mx-auto mb-3 text-purple-300" />
              <div className="text-3xl font-bold text-purple-300 mb-1">10+</div>
              <div className="text-sm text-gray-300">Industries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GroupOfCompanies;