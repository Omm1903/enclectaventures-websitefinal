import type { Metadata } from "next";
import Hero from "@/components/home/hero";
import WhatWeDo from "@/components/home/what-we-do";
import Process from "@/components/home/process";
import WhyEnclecta from "@/components/home/why-enclecta";
import Portfolio from "@/components/home/portfolio";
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
      <nav className="home-jump-nav" aria-label="Explore this page">
        <span>Explore</span>
        <a href="#services">Services</a>
        <a href="#process">How we work</a>
        <a href="#portfolio">Our work</a>
        <a href="#pricing">Pricing</a>
        <a href="#why-enclecta">Why Enclecta</a>
      </nav>
      <WhatWeDo />
      <Process />
      <Portfolio />
      <Pricing />
      <WhyEnclecta />
    </>
  );
}
