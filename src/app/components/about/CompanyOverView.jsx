'use client';

import { FaCheckCircle } from 'react-icons/fa';
import { HiOutlineUserGroup, HiOutlineLightBulb, HiOutlineChartBar } from 'react-icons/hi';
import Heading from '../Heading';

const CompanyOverview = () => {
  return (
    <section className="py-20 px-6 md:px-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Text Content */}
        <div className="space-y-6">
          <Heading headingText="About Yaazhtron" />
          <p className="text-lg text-gray-600 text-justify leading-relaxed">
      At Yaazhtron, we are a team of forward-thinking innovators committed to transforming the digital landscape.
  With over a decade of expertise, we specialize in crafting intelligent, scalable, and future-ready solutions
  tailored to evolving business needs. Rooted in strong values and a passion for technology, we empower brands
  across industries to thrive in a connected world through impactful digital experiences and strategic innovation.
          </p>

          {/* Core Values / Highlights */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <FaCheckCircle className="h-5 w-5 text-primary-2 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Integrity, Innovation, and Customer Success as our core values.</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="h-5 w-5 text-primary-2 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">10+ years of experience in IT services and digital transformation.</span>
            </div>
            <div className="flex items-center gap-2">
              <FaCheckCircle className="h-5 w-5 text-primary-2 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">Focused on industries like Retail, Fintech, Healthcare, and SaaS.</span>
            </div>
          </div>
        </div>

        {/* Right Column: Stats / Visual Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <HiOutlineUserGroup className="mx-auto h-10 w-10 text-primary-2 mb-3" />
            <h3 className="text-xl font-semibold text-gray-800">50+ Experts</h3>
            <p className="text-gray-500 text-sm">Dedicated engineers, designers, and strategists</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <HiOutlineLightBulb className="mx-auto h-10 w-10 text-primary-2 mb-3" />
            <h3 className="text-xl font-semibold text-gray-800">100+ Projects</h3>
            <p className="text-gray-500 text-sm">Delivered across 12+ countries</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <HiOutlineChartBar className="mx-auto h-10 w-10 text-primary-2 mb-3" />
            <h3 className="text-xl font-semibold text-gray-800">Industry Focus</h3>
            <p className="text-gray-500 text-sm">Retail, Healthcare, Fintech, Logistics</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <FaCheckCircle className="mx-auto h-10 w-10 text-primary-2 mb-3" />
            <h3 className="text-xl font-semibold text-gray-800">Client-Centric</h3>
            <p className="text-gray-500 text-sm">Custom solutions tailored to your business goals</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyOverview;
