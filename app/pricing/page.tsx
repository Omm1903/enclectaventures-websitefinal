import type { Metadata } from "next";
import PricingLanding from "@/components/pricing/pricing-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/pricing", "Website, E-commerce & Software Quotes",
  "Compare website and e-commerce options, and request tailored quotes for industrial software, custom business software, SaaS development and AI automation.");

export default function PricingPage() {
  return <PricingLanding />;
}
