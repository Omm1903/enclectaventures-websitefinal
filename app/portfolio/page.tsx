import type { Metadata } from "next";
import PortfolioLanding from "@/components/portfolio/portfolio-landing";

export const metadata: Metadata = {
  title: "Client Software and E-commerce Projects",
  description:
    "Explore Enclecta Ventures LLP projects for Vastaad, Rudra Arts & Handicrafts, Kanushree Wooden Arts and Adinath Healing Pune, with links to live sites.",
};

export default function PortfolioPage() {
  return <PortfolioLanding />;
}
