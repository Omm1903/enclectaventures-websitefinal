import type { Metadata } from "next";
import ServicesLanding from "@/components/services/services-landing";

export const metadata: Metadata = {
  title: "Industrial Software, SaaS & Automation Services",
  description:
    "Explore industrial software, custom business applications, client SaaS development and AI automation from Enclecta Ventures LLP. Websites and e-commerce are also available.",
};

export default function ServicesPage() {
  return <ServicesLanding />;
}
