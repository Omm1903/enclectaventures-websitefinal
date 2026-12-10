import type { Metadata } from "next";
import PricingLanding from "@/components/pricing/pricing-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/pricing", "Website, E-commerce & Software Quotes",
  "Explore business websites, semi and full e-commerce, custom industrial software and SaaS development. Request a tailored quote from Enclecta Ventures LLP.");

export default function PricingPage() {
  return <PricingLanding />;
}
