import ContactForm from "../components/ContactForm";
import CTASection from "../components/CtaSection";
import Heading from "../components/Heading";

export default function ContactPage(){
    return(
        <div>
    
<section className="relative flex min-h-[70vh] max-h-[60vh] items-center justify-center overflow-hidden bg-[#110f0f]">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    alt="Get in touch with Amayara Studios"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-[#000000c0]" />

  {/* Hero Content */}
  <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 text-center md:px-10">

    <Heading headingText="Get In Touch" color="light" />

    <h1 className="mt-5 text-3xl leading-tight text-white sm:text-4xl md:text-3xl">
      Let's start a conversation.
      <span className="block text-[#F16B50]">
        Build something great together.
      </span>
    </h1>

    <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
      We're here to help. Share your ideas, explore possibilities,
      and let's create meaningful digital experiences together.
    </p>

  </div>
</section>

  
       
      {/* <ContactForm></ContactForm> */}
      {/* <CTASection></CTASection> */}
     
        </div>
    )
}