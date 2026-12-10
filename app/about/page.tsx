import type { Metadata } from "next";
import AboutLanding from "@/components/about/about-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/about", "About Our Pune Software Company",
  "Learn how Pune-based Enclecta Ventures LLP plans and builds industrial software, custom business applications, client SaaS platforms and AI automation.");

export default function AboutPage() {
  return <AboutLanding />;
}
