"use client"
import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

// Service category component
const ServiceCategory = ({ title, tags, imageSrc, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        delay: index * 0.2,  // Stagger the animations
      }
    }
  };

  const tagVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div 
      className="border-t border-gray-800 py-8 relative"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div className="flex-1">
          <h3 className="text-2xl font-semibold mb-6">{title}</h3>
          
          {/* For UI/UX Design, show the image on mobile and on left for larger screens */}
          {title === "UI/UX Design" && imageSrc && (
            <div className="block md:hidden mb-6">
              <Image 
                src={imageSrc} 
                alt={title} 
                width={200} 
                height={200} 
                className="rounded-lg"
              />
            </div>
          )}
          
          <motion.div 
            className="flex flex-wrap gap-2"
            variants={tagVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {tags.map((tag, idx) => (
              <motion.span
                key={idx}
                className="bg-gray-900 text-white text-sm px-4 py-1 rounded-full"
                variants={tagVariants}
                whileHover={{ scale: 1.05 }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>
        
        {/* Show UI/UX design image on the right for larger screens */}
        {title === "UI/UX Design" && imageSrc && (
          <div className="hidden md:block ml-6">
            <Image 
              src={imageSrc} 
              alt={title} 
              width={200} 
              height={200} 
              className="rounded-lg"
            />
          </div>
        )}
        
        <motion.div 
          className="absolute right-0 top-8 bg-gray-900 rounded-full p-2 cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          <ChevronRight size={20} className="text-white" />
        </motion.div>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  // Service data
  const services = [
    {
      title: "Graphic Design",
      tags: ["Brochure", "Flyer Design", "Illustration", "Logo Design"],
      imageSrc: null
    },
    {
      title: "UI/UX Design",
      tags: ["Dashboard", "Website", "Mobile App", "UX Research"],
      imageSrc: "/ui-ux-example.jpg" // Replace with your actual image path
    },
    {
      title: "Illustration",
      tags: ["Concept Art", "Art Illustration", "Mascot", "Vector Design"],
      imageSrc: null
    },
    {
      title: "Web Development",
      tags: ["Web App", "Web Development", "App Development", "Software"],
      imageSrc: null
    }
  ];

  return (
    <section className="bg-black text-white py-16 px-4 relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900 to-black opacity-80 z-0"></div>
      
      {/* Animated blur effect */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-1/2 h-1/2 bg-purple-600 rounded-full filter blur-3xl opacity-10 z-0"
        animate={{ 
          x: [0, 100, -100, 0],
          y: [0, -100, 100, 0],
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Transformative Design Services</h2>
          <p className="text-xl text-gray-300">Tailored for You</p>
          <div className="mt-6 w-16 h-1 bg-gray-700 mx-auto"></div>
        </motion.div>

        <div className="space-y-0">
          {services.map((service, index) => (
            <ServiceCategory 
              key={index} 
              title={service.title} 
              tags={service.tags} 
              imageSrc={service.imageSrc}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;