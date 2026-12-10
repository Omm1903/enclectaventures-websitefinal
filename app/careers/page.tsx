import type { Metadata } from "next";
import CareersLanding from "@/components/careers/careers-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/careers", "Careers",
  "Explore careers at Enclecta Ventures LLP and check for confirmed openings in software development and digital services.");

export default function CareersPage() {
  return <CareersLanding />;
}
