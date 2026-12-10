import type { Metadata } from "next";
import ContactLanding from "@/components/contact/contact-landing";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("/contact", "Discuss Your Software Project",
  "Contact Pune-based Enclecta Ventures LLP about your industrial software, custom application, SaaS, AI automation, website or e-commerce project.");

export default function ContactPage() {
  return <ContactLanding />;
}
