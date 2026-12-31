import AboutSection from "../about/page";
import WeAreTheBestSection from "../components/about/BestSection";
import Aboutt from "../components/about/Stats";
import ContactForm from "../components/ContactForm";
import CTASection from "../components/CtaSection";
import HeroSection from "../components/HeroSection";
import IndustrySection from "../components/industrySection";
import OurTeamSection from "../components/OurTeamSection";
import SeedHubSection from "../components/SeedHub";
import ServicesSection from "../components/ServicesSection";
import { ourServicesData } from "../data/Data";
import Testimonials from "../components/Testimonials";
import OurClients from "../components/OurClient";
import OurMission from "../components/OurMission";
import HowWeWork from "../components/HowWeWork";
import IndustriesSection from "../components/IndustriesSection";

export default function HomePage() {
  return (
   <div>
   <HeroSection></HeroSection>
   
    {/* <AboutSection></AboutSection> */}
    <WeAreTheBestSection></WeAreTheBestSection>
    
    <ServicesSection></ServicesSection>
     {/* <div className=" px-20 max-md:px-10   py-10 ">
     <div>
 <div className="text-center">
      
       <Heading headingText="Our Services"></Heading>
        
        <p 
          className="text-para md:text-[1.4rem] mt-2 max-w-4xl py-5 mx-auto"
      
        >
          At YaazhTron, we provide comprehensive engineering solutions tailored to the needs of high-performance industries. From initial consultation to on-site commissioning, we ensure every system meets the highest standards of quality, safety, and compliance.

        </p>
      </div>
     </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 mt-10">
             {ourServicesData.map((item, index) => (
               <ServicesSection
               key={index}
                 id={index + 1}
                 Img={item.Img}
                 title={item.title}
                 description={item.description}
               />
             ))}
           </div>
         </div> */}
    {/* <IndustrySection></IndustrySection> */}
    <OurClients></OurClients>
   
    <SeedHubSection></SeedHubSection>
     {/* <Aboutt></Aboutt> */}
     <IndustriesSection></IndustriesSection>
     {/* <HowWeWork></HowWeWork> */}
     
    {/* <OurTeamSection></OurTeamSection> */}
    {/* <Testimonials></Testimonials> */}
    {/* <CTASection></CTASection> */}
   </div>
  );
}