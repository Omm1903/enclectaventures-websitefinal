import type { Metadata } from "next";
import Hero from "@/components/home/hero";
import WhatWeDo from "@/components/home/what-we-do";
import Process from "@/components/home/process";
import WhyEnclecta from "@/components/home/why-enclecta";
import Portfolio from "@/components/home/portfolio";
import Reviews from "@/components/home/reviews";
import Pricing from "@/components/home/pricing";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/", "Enclecta Ventures LLP | Custom Software, SaaS & AI Automation",
  `${siteConfig.description} Build connected workflows for production, inventory, billing, quotations and reporting.`, true,
);

export default function HomePage() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      <Hero />
      <WhatWeDo />
      <Process />
      <Portfolio />
      <Reviews />
      <Pricing />
      <WhyEnclecta />
    </>
  );
}
