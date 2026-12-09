import type { Metadata } from "next";
import ContactLanding from "@/components/contact/contact-landing";

export const metadata: Metadata = {
  title: "Discuss Your Software Project",
  description:
    "Tell Enclecta Ventures LLP about your industrial software, custom application, SaaS, AI automation, website or e-commerce project.",
};

export default function ContactPage() {
  return <ContactLanding />;
}
