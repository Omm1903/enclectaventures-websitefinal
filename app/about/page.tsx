import type { Metadata } from "next";
import AboutLanding from "@/components/about/about-landing";

export const metadata: Metadata = {
  title: "About Our Pune Software Company",
  description:
    "Learn how Pune-based Enclecta Ventures LLP plans and builds industrial software, custom business applications, client SaaS platforms and AI automation.",
};

export default function AboutPage() {
  return <AboutLanding />;
}
