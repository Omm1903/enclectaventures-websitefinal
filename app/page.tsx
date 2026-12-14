import type { Metadata } from "next";
import Hero from "@/components/home/hero";
import WhatWeDo from "@/components/home/what-we-do";
import Process from "@/components/home/process";
import WhyEnclecta from "@/components/home/why-enclecta";
import Portfolio from "@/components/home/portfolio";
import Reviews from "@/components/home/reviews";
import Pricing from "@/components/home/pricing";
import { siteConfig, socialLinks } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/", "Software Development Company in Pune | Enclecta Ventures LLP",
  "Enclecta Ventures LLP builds custom software, industrial systems, SaaS platforms and AI automation around business workflows. Based in Pune, serving India and international clients.", true,
);

export default function HomePage() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
    sameAs: socialLinks.map(({ href }) => href),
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
