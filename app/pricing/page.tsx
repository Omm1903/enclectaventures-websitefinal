import type { Metadata } from "next";
import PricingLanding from "@/components/pricing/pricing-landing";

export const metadata: Metadata = {
  title: "Website, E-commerce & Software Quotes",
  description:
    "Explore business websites, semi and full e-commerce, custom industrial software and SaaS development. Request a tailored quote from Enclecta Ventures LLP.",
};

export default function PricingPage() {
  return <PricingLanding />;
}
