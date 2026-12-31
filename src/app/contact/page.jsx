import Heading from "../components/Heading";


export default function ContactPage(){
    return(
        <div>
    

<section className="relative flex md:min-h-[100vh] items-center justify-center overflow-hidden bg-[#111]">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
    alt="Get in touch with Amayra Studios"
    className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
  />

  {/* Cinematic Overlays */}
  <div className="absolute inset-0 bg-black/50" />
  <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/75" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />

  {/* Decorative Glow */}
  <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a0d305]/10 blur-[120px]" />

  {/* Decorative Lines */}
  <div className="absolute inset-x-8 top-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />
  <div className="absolute inset-x-8 bottom-10 hidden border-t border-white/15 sm:block lg:inset-x-16" />

  {/* Hero Content */}
  <div
    initial={{ opacity: 0, y: 35 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8"
  >
    <div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="mb-8 flex items-center gap-3"
    >
      <span className="h-px w-8 bg-[#a0d305]" />

      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-xs">
        Amayra Studios — Let's Connect
      </span>

      <span className="h-px w-8 bg-[#a0d305]" />
    </div>

    <Heading
      headingText="Get In Touch"
      color="light"
      align="center"
    />

    <h1 className="mt-6 max-w-4xl text-2xl font-semibold leading-[1.15] tracking-[-0.05em] text-white sm:text-5xl md:text-5xl">
      Let's start a conversation.
      <span className="block text-white/55">
        Build something{" "}
        <span className="text-[#a0d305]">great together.</span>
      </span>
    </h1>

    <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
      We're here to help. Share your ideas, explore possibilities,
      and let's create meaningful digital experiences together.
    </p>

    {/* Bottom Caption */}
    <div className="mt-14 flex flex-wrap items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/40 sm:text-[10px]">
      <span>Let's Connect</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Share Ideas</span>
      <span className="h-1 w-1 rounded-full bg-[#a0d305]" />
      <span>Create Impact</span>
    </div>

  </div>
</section>


  
       
      {/* <ContactForm></ContactForm> */}
      {/* <CTASection></CTASection> */}
     
        </div>
    )
}