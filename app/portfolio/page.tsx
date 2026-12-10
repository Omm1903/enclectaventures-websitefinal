import type { Metadata } from "next";
import PortfolioLanding from "@/components/portfolio/portfolio-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/portfolio", "Client Software and E-commerce Projects",
  "Explore Enclecta Ventures LLP projects for Vastaad, Rudra Arts & Handicrafts, Kanushree Wooden Arts and Adinath Healing Pune, with links to live sites.");

export default function PortfolioPage() {
  return <PortfolioLanding />;
}
