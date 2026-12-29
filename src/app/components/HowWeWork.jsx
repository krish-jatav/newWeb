"use client"
import { useState } from "react";
import {
  MessageCircle,
  FileText,
  Map,
  Code2,
  Rocket,
  Headset,
} from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Talk",
    icon: MessageCircle,
    description:
      "We start by understanding your business, your goals and what you want to achieve.",
    benefit: "A clear understanding of your requirements",
  },
  {
    id: "02",
    title: "Quote",
    icon: FileText,
    description:
      "We provide a transparent quotation with clear pricing, scope and timelines.",
    benefit: "Transparent pricing with no surprises",
  },
  {
    id: "03",
    title: "Plan",
    icon: Map,
    description:
      "We create a project roadmap, define milestones and plan every stage of development.",
    benefit: "A structured plan for your project",
  },
  {
    id: "04",
    title: "Build",
    icon: Code2,
    description:
      "Our team brings your ideas to life with thoughtful design and quality development.",
    benefit: "A solution built around your needs",
  },
  {
    id: "05",
    title: "Launch",
    icon: Rocket,
    description:
      "We test, refine and launch your project, making sure everything works smoothly.",
    benefit: "Your project goes live with confidence",
  },
  {
    id: "06",
    title: "After launch",
    icon: Headset,
    description:
      "We can look after it and keep improving it. We agree on the work and the cost with you first.",
    benefit: "People to call who already know your project",
  },
];

export default function HowWeWork() {
  const [activeIndex, setActiveIndex] = useState(5);

  return (
    <section className="w-full bg-white px-5 py-16 md:px-10 lg:px-12">
      {/* Header */}
      <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-[#111111] md:text-5xl">
          How we work
          <span className="block text-[#999999]">
            with you
          </span>
        </h2>

        <p className="max-w-md text-base leading-relaxed text-[#333333] md:text-lg">
          Talk to the people who do the work. See your price
          in writing. Then see the work before it goes live.
        </p>
      </div>

      {/* Cards */}
 

<div className="flex w-full flex-col gap-3 lg:h-[380px] lg:flex-row">

  {steps.map((step, index) => {
    const Icon = step.icon;
    const isActive = activeIndex === index;

    return (
      <article
        key={step.id}
        onMouseEnter={() => {
          if (window.innerWidth >= 1024) {
            setActiveIndex(index);
          }
        }}
        onClick={() => setActiveIndex(index)}
        style={{
          transition: "flex 500ms cubic-bezier(0.22,1,0.36,1), height 400ms ease",
        }}
        className={`
          relative min-w-0 shrink-0 cursor-pointer overflow-hidden
          rounded-xl p-6
          ${isActive
            ? "bg-[#111111] text-white h-[300px] lg:h-auto lg:flex-[5_1_0%]"
            : "bg-[#F7F7F7] text-black h-[82px] lg:h-auto lg:flex-[1_1_0%]"
          }
        `}
      >
        {/* Number */}
        <div
          className={`
            absolute left-6 top-6 z-10 flex h-10 w-10
            items-center justify-center rounded-full border
            text-base transition-colors duration-300
            ${isActive
              ? "border-[#FF7E4D] bg-[#FF7E4D] text-black"
              : "border-gray-300 text-black"
            }
          `}
        >
          {index + 1}
        </div>

        {/* Collapsed Content */}
        <div
          className={`
            absolute bottom-6 left-6 flex items-center gap-4
            transition-opacity duration-200
            lg:flex-col lg:items-start lg:gap-4
            ${isActive
              ? "pointer-events-none opacity-0"
              : "opacity-100"
            }
          `}
        >
          <Icon size={25} strokeWidth={1.8} />

          <h3 className="whitespace-nowrap text-xl font-semibold">
            {step.title}
          </h3>
        </div>

        {/* Expanded Content */}
        <div
          className={`
            absolute inset-5 flex flex-col justify-between
            transition-all duration-500 lg:inset-6
            ${isActive
              ? "translate-x-0 opacity-100 delay-100"
              : "pointer-events-none translate-x-3 opacity-0"
            }
          `}
        >
          {/* Top Content */}
          <div className="pl-12 pt-1 lg:pl-14">
            <h3 className="mb-3 text-xl font-semibold md:text-2xl">
              {step.title}
            </h3>

            <p className="max-w-md text-sm leading-6 text-gray-400 md:text-base md:leading-7">
              {step.description}
            </p>
          </div>

          {/* Bottom Content */}
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[180px_1fr]">

            <div className="flex items-center gap-3 text-[#FF7E4D] sm:flex-col sm:items-start sm:gap-3">
              <Icon size={36} strokeWidth={1.8} />

              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                {step.title}
              </h2>
            </div>

            <div className="border-t border-gray-700 pt-3">
              <span className="mb-2 block text-sm text-gray-400">
                You get
              </span>

              <p className="text-sm font-semibold leading-relaxed text-white md:text-base">
                {step.benefit}
              </p>
            </div>

          </div>
        </div>

      </article>
    );
  })}

</div>


    </section>
  );
}
