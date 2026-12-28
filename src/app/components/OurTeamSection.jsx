
"use client"
import { motion } from "framer-motion";
import { GoArrowUpRight } from "react-icons/go";
// import { Button } from "./Button";
import Link from "next/link";
import Heading from "./Heading";
import { useState } from "react";

export default function OurTeamSection() {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      name: 'Mr. Paramasivam Mathappan',
      role: 'Managing Director & CEO',
      desc: "20+ yrs in global fabrication and process systems.",
      image: 'CeoIMG.jpg',
      details: {
        experience: "20+ years",
        specialization: "Global Fabrication & Process Systems",
        expertise: ["Strategic Leadership", "Business Development", "International Operations"],
        achievements: "Led expansion into 15+ countries with focus on precision engineering solutions"
      }
    },
    {
      name: 'Mr. Gaganpreet Singh',
      role: 'Head - Finance & Export Strategy',
      desc: "11+ yrs in export finance and compliance.",
      image: 'Headfinance.jpg',
      details: {
        experience: "11+ years",
        specialization: "Export Finance & Compliance",
        expertise: ["Financial Strategy", "Export Compliance", "Risk Management"],
        achievements: "Streamlined export processes resulting in 40% efficiency improvement"
      }
    },
    {
      name: 'Mr. Anish K. Punnakkuzhiyil',
      role: 'Head - Intl. Construction & Projects',
      desc: "17+ yrs in oil & gas project execution.",
      image: 'PMP.jpg',
      details: {
        experience: "17+ years",
        specialization: "Oil & Gas Project Execution",
        expertise: ["Project Management", "International Construction", "Quality Assurance"],
        achievements: "Successfully delivered 50+ international projects on time and within budget"
      }
    },
  ];

  const handleCardClick = (index) => {
    setSelectedMember(selectedMember === index ? null : index);
  };

  return (
    <div className="px-10 md:px-20">
      <div className="bg-[#F8F8F8] rounded-3xl p-5">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Heading headingText="Meet Our Experts" />
          </motion.div>
          
          <motion.p 
            className="md:max-w-2xl mx-auto py-5 text-lg text-gray-600"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Behind every precision-engineered solution at YAAZHTRON stands a team of industry veterans, innovators, and problem-solvers—bringing decades of expertise in fabrication, design, and process excellence across global standards.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div 
            className="flex justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link href="/contact">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <Button 
                  label="Get In Touch" 
                  icon={<GoArrowUpRight />} 
                  className="flex justify-center items-center gap-4 bg-primary-2 text-white" 
                />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Team Grid */}
        <motion.div 
          className="flex items-start flex-wrap justify-center gap-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="bg-white group relative flex flex-col w-[300px] h-[350px] shadow-md hover:shadow-2xl border border-gray-200 rounded-lg overflow-hidden transition-all duration-500 cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -8 }}
              onClick={() => handleCardClick(index)}
            >
              {/* Image Container */}
              <div className="flex justify-center items-center w-full h-[280px] p-4 group-hover:h-[180px] transition-all duration-500">
                <motion.div
                  className="h-[200px] group-hover:h-[0px] group-hover:w-[0px] overflow-hidden rounded-xl transition-all duration-500"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="object-contain h-full w-full rounded-xl"
                  />
                </motion.div>
              </div>
              
              {/* Basic Content Container */}
              <motion.div 
                className="flex-1 p-4 text-center flex flex-col justify-center group-hover:pb-2 transition-all duration-500"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
              >
                <h3 className="font-bold text-lg text-gray-800 mb-2 leading-tight group-hover:text-base group-hover:mb-1 transition-all duration-300">
                  {member.name}
                </h3>
                <p className="text-primary-2 font-medium text-sm mb-2 group-hover:text-xs group-hover:mb-1 transition-all duration-300">
                  {member.role}
                </p>
                {/* <p className="text-gray-600 text-sm leading-relaxed group-hover:text-xs group-hover:opacity-80 transition-all duration-300">
                  {member.desc}
                </p> */}
              </motion.div>

              {/* Detailed Information Overlay */}
              <motion.div 
                className={`absolute inset-0 bg-white/95 backdrop-blur-sm p-4 flex flex-col justify-end transition-all duration-500 pointer-events-none ${
                  selectedMember === index ? 'opacity-100 pointer-events-auto' : 'opacity-0 group-hover:opacity-100 group-hover:pointer-events-auto'
                }`}
                initial={{ y: 20 }}
                whileInView={{ y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-t from-white via-white/90 to-transparent p-4 rounded-lg">
                  <div className="space-y-3 text-left">
                    <div>
                      <h4 className="font-semibold text-primary-2 text-sm mb-1">Experience</h4>
                      <p className="text-xs text-gray-700">{member.details.experience}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-primary-2 text-sm mb-1">Specialization</h4>
                      <p className="text-xs text-gray-700">{member.details.specialization}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-primary-2 text-sm mb-1">Key Expertise</h4>
                      <div className="flex flex-wrap gap-1">
                        {member.details.expertise.map((skill, skillIndex) => (
                          <span 
                            key={skillIndex}
                            className="bg-primary-2/10 text-primary-2 px-2 py-1 rounded-full text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-primary-2 text-sm mb-1">Key Achievement</h4>
                      <p className="text-xs text-gray-700 leading-relaxed">{member.details.achievements}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Hover Indicator */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-primary-2 text-white rounded-full p-1">
                  <GoArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}