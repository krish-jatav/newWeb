
import { notFound } from "next/navigation";
import { servicesData } from "../../../../data/servicesData";
import ServiceDetails from "@/app/components/services/ServiceDetails";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug,
  }));
}

export default async function ServicePage({ params }) {
  const { slug } = await params;

  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  return <ServiceDetails service={service} />;
}