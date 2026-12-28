import { notFound } from "next/navigation";
import { servicesData } from "../../../../data/servicesData";
import ServiceDetails from "@/app/components/services/ServiceDetails";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export default function ServicePage({ params }) {
  const service = servicesData[params.slug];

  if (!service) {
    notFound();
  }

  return <ServiceDetails service={service} />;
}