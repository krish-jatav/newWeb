
"use client";

import React from "react";
import { motion } from "framer-motion";
import { ourClientsData } from "../data/Data";
import Heading from "./Heading";

export default function OurClients() {
  // Duplicate logos for a seamless infinite carousel
  const clients = [...ourClientsData, ...ourClientsData];

  return (
    <section className="relative overflow-hidden   py-10">

      <div className="mx-auto max-w-9xl">

       {/* Section Heading */}
<div className="mb-14 flex flex-col items-center text-center">

  {/* Section Label */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="mb-4 flex items-center justify-center"
>
  <div className=" inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 px-3 py-1.5">
    {/* <span className="h-1.5 w-1.5 rounded-full bg-[#8873C9]" /> */}

    <span className="text-[10px] font-semibold tracking-[0.18em] text-[#000000]">
      TRUSTED PARTNERS
    </span>
  </div>
</motion.div>

  {/* Reusable Heading */}
  <motion.div
    initial={{ opacity: 0, y: 25 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
  >
    <Heading
      headingText="Great things happen together."
      tag="h2"
      align="center"
    />
  </motion.div>

  {/* Description */}
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: 0.15 }}
    className="mt-5 max-w-xl text-sm leading-7 text-[#77716D] md:text-base"
  >
    We're proud to collaborate with forward-thinking brands
    and businesses to turn ambitious ideas into meaningful
    digital experiences.
  </motion.p>

</div>

        {/* Logo Carousel */}
        {ourClientsData.length > 0 && (
          <div className="relative">

            {/* Gradient Overlays */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8F7F2] to-transparent md:w-32" />

            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8F7F2] to-transparent md:w-32" />

            <div className="overflow-hidden py-6">

              <motion.div
                className="flex w-max items-center gap-5 md:gap-8"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  x: {
                    duration: Math.max(20, ourClientsData.length * 4),
                    ease: "linear",
                    repeat: Infinity,
                  },
                }}
                whileHover={{ animationPlayState: "paused" }}
              >

                {clients.map((client, index) => (
                  <motion.div
                    key={`${client.name}-${index}`}
                    whileHover={{
                      y: -6,
                      scale: 1.04,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 18,
                    }}
                    className="group flex h-24 w-40 flex-shrink-0 items-center justify-center rounded-2xl border border-black/[0.04] bg-white px-6 py-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] md:h-28 md:w-52"
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="max-h-full w-full object-contain grayscale opacity-60 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                    />
                  </motion.div>
                ))}

              </motion.div>

            </div>
          </div>
        )}

        {/* Bottom Text */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 text-center"
        >
          <div className="h-px w-16 bg-[#F16B50]" />

          <p className="text-xs font-medium tracking-wide text-[#77716D] md:text-sm">
            Building partnerships. Creating possibilities. Delivering impact.
          </p>
        </motion.div> */}

      </div>
    </section>
  );
}
