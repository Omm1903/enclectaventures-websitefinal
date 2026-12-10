import type { Metadata } from "next";
import ServicesLanding from "@/components/services/services-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/services", "Industrial Software, SaaS & Automation Services",
  "Explore industrial software, custom business software, SaaS development and AI automation from Pune-based Enclecta Ventures LLP, plus websites and e-commerce.");

export default function ServicesPage() {
  return <ServicesLanding />;
}
