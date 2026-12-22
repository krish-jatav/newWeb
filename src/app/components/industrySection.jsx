import { FaArrowRight, FaCircle } from "react-icons/fa";


const industries = [
  {
    title: "Biopharma & Pharma",
    Image:"/biopharma.webp",
    description: [
      "GMP-grade stainless steel vessels, fermenters, and reactors",
      "Pressure vessels and sanitary piping systems",
      "Integrated skid systems with CIP/SIP capabilities",
      "Cleanroom-compatible stainless steel fabrications",
      "Designed for top-tier hygiene, traceability, and scalable production",
    ],
  },

    {
    title: "Chemical, Oil & Gas & Adhesives",
    Image:"/Chemical.webp",
    description: [
      "Heavy-duty process and pressure vessels",
      "Scrubbers, separators, and API-compliant piping",
      "High-viscosity mixing/storage tanks for adhesives",
      "Vessels for epoxies, PVAC, and solvent-based systems",
      "Equipped with shear mixers, vacuum mixing, and dosing systems",
    ],
  },
 
  {
    title: " Food & Beverage",
    Image:"/Beverage.webp",
    description: [
      "Food-grade tanks, mixing vessels, and storage systems",
      "Hygienic piping designed to FDA, EHEDG, and 3A standards",
      "Automation-ready processing equipment",
      "Engineered for cleanliness, safety, and operational efficiency",
    ],
  },

  {
    title: "Extraction & Desolventizing",
    Image:"/Extraction.webp",
    description: [
      "Industrial extractor vessels for plant-based processing",
      "Desolventizer units for solvent separation",
      "Solvent-recovery systems supporting sustainable operations",
      "Optimized for industrial-scale extraction and solvent management",
    ],
  },
   {
    title: "Distillation",
    Image:"/image_25.webp",
    description: [
      "Anti-oxidation copper pot stills and wash stills",
      "High-efficiency condensers and copper reducing elbows",
      "Custom-built distillation assemblies for purity and thermal efficiency",
    ],
  },
  {
    title: "Renewable Energy",
    Image:"https://images.unsplash.com/photo-1701313992863-bf4999751946?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description: [
      "Stainless steel process vessels for solar and biofuel applications",
      "Modular skid systems supporting clean-energy plants",
      "Corrosion-resistant fabrication for long-term operation",
    ],
  },
  {
    title: "Semiconductor & Aerospace (Future-Ready)",
    Image:"/Semiconductor.webp",
    description: [
      "Ultra-clean stainless steel vessels and systems",
      "Chemical and gas delivery & waste management units",
      "Precision piping and support frames to aerospace-grade standards",
      "Engineered for next-gen chip manufacturing and aerospace environments",
    ],
  },
];





export default function IndustrySection() {
  return (
    <div className="py-10">
      <div className=" px-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
          <div className="md:w-1/2 flex flex-col justify-center">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Industries <span className="text-primary-2">We Serve</span>
            </h1>

            <p className="text-lg text-gray-700">
             At Yaazhtron Engineering, we cater to a diverse range of industries—delivering precision-crafted, code-compliant process equipment for biopharma, food & beverage, distillation, extraction, semiconductors, and beyond. Our solutions are engineered to meet the highest performance, safety, and regulatory standards across every sector we serve.
            </p>
          </div>
          <div className="md:w-1/2">
            <div className="rounded-lg max-h-[50vh] overflow-hidden">
              <img
                src="/image_22.png"
                alt="Industry equipment"
                className="w-full h-auto object-center"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-md:py-10">
{industries.map((industry, index) => (
  <div
    key={index}
    className="pt-8"
  >
<div className="flex flex-col min-h-full gap-5 bg-[#f3f3f3]  p-5 rounded-2xl ">
      <div className="max-h-[55vh]  w-full overflow-hidden rounded-xl  max-md:w-full ">
      <img className="h-full w-full object-cover" src={industry.Image} alt="Images" />
    </div>
   <div>
     <h2 className="text-lg lg:text-2xl font-semibold mb-4">{industry.title}</h2>
  
    <ul className="list-disc list-inside space-y-2 text-gray-700">
      {industry.description.map((point, idx) => (
        <li key={idx} className="flex  items-center gap-2 ">
          {/* <FaArrowRight className="text-primary-2 mt-1" /> */}
          <FaCircle size={5} className="text-primary-2 mt-1"></FaCircle>
          <span className="max-md:text-sm">{point}</span>
        </li>
      ))}
    </ul>
   </div>
</div>
  </div>
))}


        </div>
      </div>
    </div>
  );
}
