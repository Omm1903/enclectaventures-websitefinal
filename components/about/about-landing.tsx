import Link from "next/link";
import Container from "@/components/layout/container";
import PageIntro from "@/components/layout/page-intro";
import Reveal from "@/components/ui/reveal";
import ServicesMotion from "@/components/services/services-motion";
import Ico from "@/components/services/service-icons";
import AboutHeroArt from "./about-hero-art";
import { FEATURED } from "@/lib/featured-projects";
import "@/components/services/services-landing.css";
import "./about.css";

const CAPABILITIES = [
  { title: "Industrial & Manufacturing Software", slug: "industrial-software", icon: "gear", text: "Connect production, inventory, quotations, billing and reporting around the way your operation works." },
  { title: "Custom Software Development", slug: "product-engineering", icon: "code", text: "Build applications and integrations for the approvals, data and tasks your team handles every day." },
  { title: "SaaS Development", slug: "saas-development", icon: "layers", text: "Plan and build a platform for your customers, from a focused first release onward." },
  { title: "AI & Workflow Automation", slug: "ai-automation", icon: "sparkle", text: "Reduce repetitive document, enquiry and reporting work with appropriate human review." },
];

const STEPS = [
  { title: "Understand", text: "Learn the people, systems and decisions behind the work." },
  { title: "Scope", text: "Agree priorities, deliverables and review points." },
  { title: "Build", text: "Share working versions and respond to feedback." },
  { title: "Launch", text: "Test the agreed work and plan access and handover." },
  { title: "Support", text: "Discuss maintenance and the next useful improvements." },
];

export default function AboutLanding() {
  return (
    <div className="sv-page ab-page">
      <ServicesMotion />
      <PageIntro
        eyebrow="About Enclecta Ventures LLP"
        title="Technology Built Around Your Business"
        description="Enclecta Ventures LLP is a Pune-based technology company building custom software, SaaS platforms, industrial systems, AI automation and business websites. We turn business requirements into practical digital solutions for organizations in India and internationally."
        art={<AboutHeroArt />}
      />

      <section className="sv-panel sv-p-services" aria-labelledby="ab-build-title">
        <Container>
          <Reveal className="ab-section-head">
            <h2 id="ab-build-title" className="heading-font sv-h2">What We Build</h2>
            <p className="body-font sv-sub">Our work starts with the business problem, then the software and services needed to solve it.</p>
          </Reveal>
          <div className="ab-cap-grid">
            {CAPABILITIES.map((capability, index) => (
              <Reveal key={capability.slug} delay={index * 70} className="h-full">
                <article className="ab-cap-card">
                  <span className="ab-cap-icon" aria-hidden="true"><Ico name={capability.icon} /></span>
                  <h3 className="heading-font"><Link href={`/services/${capability.slug}`}>{capability.title}</Link></h3>
                  <p className="body-font">{capability.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="body-font ab-also">We also build <Link href="/services/website-development">business websites and e-commerce sites</Link>, with scope and support agreed for each project.</p>
        </Container>
      </section>

      <section className="sv-panel sv-p-stack" aria-labelledby="ab-work-title">
        <Container>
          <Reveal className="ab-section-head">
            <h2 id="ab-work-title" className="heading-font sv-h2">How We Work</h2>
            <p className="body-font sv-sub">As a technology partner, we keep communication clear from the first discussion through handover and support.</p>
          </Reveal>
          <ol className="ab-step-grid">
            {STEPS.map((step, index) => (
              <li key={step.title} className="ab-step">
                <span className="ab-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="heading-font">{step.title}</h3>
                <p className="body-font">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <div className="sv-panel sv-p-services">
        <Container className="ab-two-col">
          <Reveal>
            <section aria-labelledby="ab-team-title">
              <h2 id="ab-team-title" className="heading-font sv-h2">Our Team</h2>
              <p className="body-font sv-sub">Ask who will work on your project and how decisions, reviews and support will be handled. We discuss responsibilities during scoping.</p>
            </section>
          </Reveal>
          <Reveal delay={90}>
            <section aria-labelledby="ab-projects-title">
              <h2 id="ab-projects-title" className="heading-font sv-h2">Our Work</h2>
              <p className="body-font sv-sub">Read the scope of documented client projects and see the public work where available.</p>
              <ul className="ab-work-links">
                {FEATURED.map((work) => (
                  <li key={work.slug}><Link href={`/portfolio/${work.slug}`}>{work.name} project details <span aria-hidden="true">↗</span></Link></li>
                ))}
              </ul>
            </section>
          </Reveal>
        </Container>
      </div>

      <section className="sv-panel sv-p-cta ab-cta" aria-labelledby="ab-cta-title">
        <Container>
          <Reveal>
            <h2 id="ab-cta-title" className="heading-font sv-h2">Discuss Your Requirements</h2>
            <p className="body-font sv-sub">Tell us about the workflow, product or website you need and the systems it must work with.</p>
            <Link href="/contact#contact-form" className="sv-btn">Discuss Your Requirements</Link>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
