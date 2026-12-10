import type { Metadata } from "next";
import AboutLanding from "@/components/about/about-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/about", "About Our Pune Technology Company",
  "Meet Enclecta Ventures LLP, a Pune-based technology company. Explore our industrial software, custom business software, SaaS and AI automation services, approach and documented work.");

export default function AboutPage() {
  return <AboutLanding />;
}
