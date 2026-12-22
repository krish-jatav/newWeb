import ContactForm from "../components/ContactForm";
import CTASection from "../components/CtaSection";
import Heading from "../components/Heading";

export default function ContactPage(){
    return(
        <div>
              <div className="relative w-full">
        <img
          src="https://images.unsplash.com/photo-1730584475795-f0be0efd606e?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Products Hero"
          className="inset-0 w-full min-h-[50vh] max-h-[60vh] max-md:h-full  object-cover"
        />
        <div className="absolute inset-0 bg-[#000000c0] bg-opacity-10" />
        <div className="absolute inset-0 text-[#FFF] flex flex-col items-center justify-center text-center px-4 md:px-16">
          <Heading headingText="Get In Touch"></Heading>
          <p className=" max-w-xl text-gray-300 pt-2 ">
         We're here to help—let's build something great together.
          </p>
        </div>
      </div>
  
       
      <ContactForm></ContactForm>
      {/* <CTASection></CTASection> */}
     
        </div>
    )
}