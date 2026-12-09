/** Quote options shared by the homepage and /pricing. No public fixed prices. */
export type PricingOption = {
  name: string;
  description: string;
  features: string[];
  serviceSlug: "website-development" | "industrial-software" | "saas-development";
};

export const PRICING_OPTIONS: PricingOption[] = [
  {
    name: "Business Websites",
    description: "A clear online home for businesses that need to explain their work and receive enquiries.",
    features: ["Responsive pages shaped around your content", "Clear contact and enquiry paths", "Search basics and mobile usability"],
    serviceSlug: "website-development",
  },
  {
    name: "Semi E-commerce",
    description: "Showcase a catalogue and help buyers enquire before an order is placed.",
    features: ["Product or service catalogue", "Enquiry or order-request flow", "Content and catalogue management"],
    serviceSlug: "website-development",
  },
  {
    name: "Full E-commerce",
    description: "An online store for businesses ready to sell products and manage orders online.",
    features: ["Product catalogue and cart", "Checkout and payment integration", "Order management workflows"],
    serviceSlug: "website-development",
  },
  {
    name: "Custom Business & Industrial Software",
    description: "Software designed around the way your teams run operations and make decisions.",
    features: ["Production, inventory and billing workflows", "Quotations, approvals and reporting", "Connections to existing systems where needed"],
    serviceSlug: "industrial-software",
  },
  {
    name: "SaaS Development for Clients",
    description: "Plan and build a software platform for your customers or internal teams.",
    features: ["User accounts and access roles", "Core product workflows and dashboards", "Subscription or payment flows where needed"],
    serviceSlug: "saas-development",
  },
];

export const SHARED_INCLUSIONS = [
  "For websites, no fixed page limit; pages follow business requirements",
  "Unlimited revisions until deployment",
  "A dedicated team for project support",
  "One month of free maintenance after deployment",
];

export const pricingEnquiryHref = (serviceSlug: PricingOption["serviceSlug"]) =>
  `/contact?service=${serviceSlug}#contact-form`;
