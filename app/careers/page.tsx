import type { Metadata } from "next";
import CareersLanding from "@/components/careers/careers-landing";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore careers at Enclecta Ventures LLP and check for confirmed openings in software development and digital services.",
};

export default function CareersPage() {
  return <CareersLanding />;
}
