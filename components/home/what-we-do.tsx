import Link from "next/link";
import Section from "@/components/layout/section";
import Reveal from "@/components/ui/reveal";
import Button from "@/components/ui/button";
import Ico from "@/components/services/service-icons";
import "./what-we-do.css";

type ServiceCard = {
  title: string;
  description: string;
  href: string;
  icon: string;
  tags?: string[];
};

const services: ServiceCard[] = [
  {
    title: "Industrial & Manufacturing Software",
    description: "Connect production, inventory and reporting around your operations.",
    href: "/services/industrial-software",
    icon: "gear",
    tags: ["Production", "Inventory", "Operations"],
  },
  {
    title: "SaaS Development",
    description: "Turn your product idea into a working software platform.",
    href: "/services/saas-development",
    icon: "layers",
    tags: ["MVP development", "Platforms", "Integrations"],
  },
  {
    title: "Custom Software Development",
    description: "Applications shaped around your team and workflows.",
    href: "/services/product-engineering",
    icon: "monitor",
  },
  {
    title: "AI & Workflow Automation",
    description: "Connect tools and reduce repetitive work.",
    href: "/services/ai-automation",
    icon: "sparkle",
  },
  {
    title: "Data & Reporting",
    description: "Clear dashboards for better business visibility.",
    href: "/services/data-analytics",
    icon: "chart",
  },
  {
    title: "Websites & E-commerce",
    description: "Build your presence and enable online sales.",
    href: "/services/website-development",
    icon: "globe",
  },
];

function Arrow({ className = "" }: { className?: string }) {
  return <Ico name="arrow" className={className} />;
}

function IndustrialDiagram() {
  return (
    <svg className="wwd-diagram" viewBox="0 0 260 168" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M49 40h35c9 0 14 5 14 14v19m78-33h35c9 0 14 5 14 14v19M49 128h35c9 0 14-5 14-14V95m78 33h35c9 0 14-5 14-14V95" />
        <rect x="84" y="56" width="92" height="57" rx="8" />
        <path d="M130 113v14m-23 0h46" />
        <rect x="9" y="10" width="49" height="49" rx="8" />
        <rect x="202" y="10" width="49" height="49" rx="8" />
        <rect x="9" y="109" width="49" height="49" rx="8" />
        <rect x="202" y="109" width="49" height="49" rx="8" />
        <path d="M22 41h23m-19-5 6-12 7 12m175 4h25m-21-6 9-9 9 9m-212 99h20m-17-7 4 7-4 8m184-7h8v12h-8zm13-8h8v20h-8z" />
      </g>
      <g stroke="var(--brand-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="130" cy="84" r="13" />
        <circle cx="130" cy="84" r="4" />
        <path d="M130 65v6m0 26v6m-19-19h6m26 0h6m-32-13 4 4m18 18 4 4m0-26-4 4m-18 18-4 4" />
      </g>
    </svg>
  );
}

function SaaSDiagram() {
  return (
    <svg className="wwd-diagram" viewBox="0 0 260 168" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="36" y="28" width="210" height="126" rx="9" />
        <path d="M36 53h210M53 70h48m-48 13h36m-36 13h45m-45 13h31" />
        <rect x="116" y="68" width="49" height="32" rx="5" />
        <rect x="174" y="68" width="49" height="32" rx="5" />
        <rect x="116" y="109" width="49" height="32" rx="5" />
        <rect x="174" y="109" width="49" height="32" rx="5" />
        <path d="M62 15h170c9 0 14 5 14 14v15" />
      </g>
      <g fill="var(--brand-orange)">
        <circle cx="52" cy="41" r="3" /><circle cx="63" cy="41" r="3" /><circle cx="74" cy="41" r="3" />
      </g>
      <path d="M126 135h29m29 0h29" stroke="var(--brand-orange)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ServiceLink({ service, index, featured = false }: { service: ServiceCard; index: number; featured?: boolean }) {
  return (
    <li>
      <Link href={service.href} className={`wwd-card${featured ? " wwd-card-featured" : ""}`}>
        <span className="wwd-card-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <Arrow className="wwd-card-arrow" />
        <div className="wwd-card-main">
          <span className="wwd-card-icon"><Ico name={service.icon} /></span>
          <div className="wwd-card-copy">
            <h3 className="heading-font wwd-card-title">{service.title}</h3>
            <span className="body-font wwd-card-description">{service.description}</span>
          </div>
        </div>
        {featured && (
          <>
            <span className="wwd-card-tags body-font" aria-hidden="true">
              {service.tags?.map((tag) => <span key={tag}>{tag}</span>)}
            </span>
            <span className="wwd-card-art">{index === 0 ? <IndustrialDiagram /> : <SaaSDiagram />}</span>
          </>
        )}
      </Link>
    </li>
  );
}

export default function WhatWeDo() {
  return (
    <Section id="services" space="none" width="wide" className="wwd-section">
      <Reveal className="wwd-heading">
        <p className="heading-font wwd-eyebrow">Our technology solutions</p>
        <h2 className="heading-font wwd-title">Software That Powers Your Business</h2>
        <p className="body-font wwd-subtitle">
          Custom software, SaaS platforms and automation built around your operations.
        </p>
      </Reveal>

      <Reveal>
        <ul className="wwd-featured-grid" aria-label="Featured services">
          {services.slice(0, 2).map((service, index) => (
            <ServiceLink key={service.href} service={service} index={index} featured />
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <ul className="wwd-small-grid" aria-label="More services">
          {services.slice(2).map((service, index) => (
            <ServiceLink key={service.href} service={service} index={index + 2} />
          ))}
        </ul>
      </Reveal>

      <Reveal className="wwd-cta">
        <p className="heading-font">Have a workflow or product idea in mind?</p>
        <Button href="/contact#contact-form" variant="primary" size="lg">
          Discuss Your Project <Arrow className="wwd-cta-arrow" />
        </Button>
      </Reveal>
    </Section>
  );
}
