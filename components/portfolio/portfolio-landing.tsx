import Link from "next/link";
import Container from "@/components/layout/container";
import Reveal from "@/components/ui/reveal";
import HeroSky from "@/components/services/services-hero-sky";
import ServicesMotion from "@/components/services/services-motion";
import PortfolioHeroArt from "./portfolio-hero-art";
import PortfolioTitle from "./portfolio-title";
import SectionHead from "./section-head";
import FeaturedProjects from "./featured-projects";
import PortfolioWork from "./portfolio-work";
import PortfolioTech from "./portfolio-tech";
import ProcessSteps from "./process-steps";
import CtaArt from "@/components/services/cta-art";
import { FEATURED, OTHERS } from "@/lib/featured-projects";
import "@/components/services/services-landing.css"; // same palette, hero, cards and 3D tilt as /services
import "./portfolio.css";
import "./portfolio-v2.css";

/* =========================================================
   Page = 6 sections, each glides up as you scroll (same <Reveal> as the homepage):
   Hero → Documented case studies and other confirmed projects → What we can build (services)
   → Technologies (2 moving rows) → How every project runs (steps appear one by one) → CTA
   The hero is unchanged. Project pages read from lib/featured-projects.ts.
   ========================================================= */

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
  </svg>
);

const STEPS: [string, string][] = [
  ["Discover", "We discuss your users, workflows and constraints before planning the scope."],
  ["Design", "We plan the screens and flow around the agreed requirements."],
  ["Build", "We review working software and adjust it against the project brief."],
  ["Launch and support", "We test, hand over and discuss support needs for the next stage."],
];

export default function PortfolioLanding() {
  return (
    <div className="sv-page pl-page">
      <ServicesMotion />

      {/* ---------- 1 · Hero (unchanged) ---------- */}
      <section className="sv-panel sv-p-hero" aria-labelledby="sv-hero-title" data-no-reveal>
        <HeroSky />
        <PortfolioHeroArt />
        <div className="sv-hero-top">
          <span className="sv-pill">Enclecta Ventures</span>
          <p className="body-font sv-hero-lead">
            Selected project work and the services we can build for your business.
          </p>
        </div>
        <div className="sv-hero-bottom">
          <PortfolioTitle />
          <a href="#pl-about" className="sv-scroll">
            Scroll to explore
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
            </svg>
          </a>
        </div>
      </section>

      {/* ---------- 2 · Documented case studies and other confirmed projects ---------- */}
      <section className="sv-panel sv-p-services" id="pl-about" aria-labelledby="pl-feat-title">
        <Container>
          <SectionHead
            id="pl-feat-title"
            eyebrow="Featured work"
            title="Featured"
            accent="projects."
            text="Explore the project details currently available from our work."
          />
          <FeaturedProjects projects={FEATURED} others={OTHERS} />
        </Container>
      </section>

      {/* ---------- 3 · What we can build (services only) ---------- */}
      <section className="sv-panel sv-p-services" aria-labelledby="pl-build-title">
        <Container>
          <SectionHead
            id="pl-build-title"
            eyebrow="Our services"
            title="What we can"
            accent="build."
            text="These are services we offer. The projects above show work already delivered."
          />
          <PortfolioWork />
        </Container>
      </section>

      {/* ---------- 4 · Technologies (2 moving rows) ---------- */}
      <section className="sv-panel sv-p-services" aria-labelledby="pl-tech-title">
        <Container>
          <SectionHead
            id="pl-tech-title"
            eyebrow="Our stack"
            title="Technologies"
            accent="we work with."
            text="Modern, proven tools chosen for speed and longevity."
          />
        </Container>
        <PortfolioTech />
      </section>

      {/* ---------- 5 · How we deliver (steps appear one by one) ---------- */}
      <section className="sv-panel sv-p-services" aria-labelledby="pl-process-title">
        <Container>
          <SectionHead id="pl-process-title" eyebrow="Our process" title="How every" accent="project runs." />
          <ProcessSteps steps={STEPS} />
        </Container>
      </section>

      {/* ---------- 6 · CTA ---------- */}
      <section className="sv-panel sv-p-cta" aria-labelledby="sv-cta-title">
        <Container>
          <Reveal className="sv-cta ca-cta">
            <div className="ca-cta-copy">
              <h2 id="sv-cta-title" className="heading-font sv-cta-title">
                Have an idea worth building?
              </h2>
              <p className="body-font sv-sub">
                Send a few lines about the problem, users and systems involved so we can discuss a useful next step.
              </p>
              <Link href="/contact#contact-form" className="sv-btn">
                Discuss Your Project <Arrow />
              </Link>
            </div>
            <CtaArt icon="monitor" chips={[["check", "Project scope"], ["bolt", "Useful workflows"], ["chart", "Clear reporting"], ["heart", "Your team"]]} />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
