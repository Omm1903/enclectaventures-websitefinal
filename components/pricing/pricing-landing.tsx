import Link from "next/link";
import Container from "@/components/layout/container";
import Reveal from "@/components/ui/reveal";
import HeroSky from "@/components/services/services-hero-sky";
import ServicesMotion from "@/components/services/services-motion";
import PricingHeroArt from "./pricing-hero-art";
import PricingTitle from "./pricing-title";
import { Check, PricingInclusions, PricingScopeNote, QuoteCards } from "./quote-options";
import "@/components/services/services-landing.css"; /* hero, card, button and palette styles are shared with /services */
import "./pricing-page.css";

const VALUE_CARDS = [
  { title: "Search Foundations", text: "Clarify which search basics, page titles, descriptions and mobile usability checks are included in your scope." },
  { title: "Ownership & Access", text: "Agree who owns the delivered code and accounts, and what access and documentation you receive at handover." },
  { title: "Ongoing Costs & Support", text: "Understand hosting and domain renewals, third-party charges and support after the included maintenance month." },
];

const QUOTE_CHECKLIST = [
  "Written scope and deliverables",
  "Clear quotation and payment milestones",
  "Agreed timeline",
  "Defined support and maintenance",
  "Separately identified recurring costs",
];

const FAQ = [
  { q: "Why do the options say Request a Quote?", a: "Final pricing depends on scope, features and complexity. We confirm the work and provide a quotation before a project starts." },
  { q: "Is there a fixed website page limit?", a: "No. The number of pages follows your business requirements and is agreed in the project scope." },
  { q: "What does the maintenance month include?", a: "One month of maintenance after deployment is included. The written scope defines what is covered and how support works after that month." },
  { q: "Are hosting, a domain and third-party tools included?", a: "Hosting, domain registration and applicable third-party costs are separate and identified in the quotation." },
  { q: "What should I share for a quote?", a: "Tell us the type of project, who will use it, the main workflows or pages, any existing systems and your priorities. A short brief is enough to start." },
];

export default function PricingLanding() {
  return (
    <div className="sv-page pp-page">
      <ServicesMotion />

      {/* ---------- 1 · Hero (same sky, hub art and letter-drop title as /services, with pricing icons) ---------- */}
      <section className="sv-panel sv-p-hero" aria-labelledby="sv-hero-title" data-no-reveal>
        <HeroSky />
        <PricingHeroArt />
        <div className="sv-hero-top">
          <span className="sv-pill">Enclecta Ventures</span>
          <p className="body-font sv-hero-lead">
            Explore website, e-commerce, business software and SaaS development options. Every quote starts with your requirements.
          </p>
        </div>

        <div className="sv-hero-bottom">
          <PricingTitle />
          <a href="#pp-plans" className="sv-scroll">
            Scroll to explore
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
            </svg>
          </a>
        </div>
      </section>

      {/* ---------- 2 · Project options and shared inclusions ---------- */}
      <section className="sv-panel sv-p-services" id="pp-plans" aria-labelledby="pp-quote-title">
        <Container>
          <Reveal className="sv-head">
            <h2 id="pp-quote-title" className="heading-font sv-h2">Choose the right starting point</h2>
            <p className="body-font sv-sub">Explore what each type of project can include, then share your requirements for a tailored quote.</p>
          </Reveal>
          <QuoteCards />
          <PricingInclusions />
          <PricingScopeNote />
        </Container>
      </section>

      {/* ---------- 3 · Custom solution banner ---------- */}
      <section className="sv-panel sv-p-cta" aria-labelledby="pp-custom-title">
        <Container>
          <Reveal className="sv-head mb-0">
            <h2 id="pp-custom-title" className="heading-font sv-h2">Need a Custom Business or Industrial Solution?</h2>
            <p className="body-font sv-sub">We build tailored software, SaaS platforms and connected systems around your business workflows.</p>
            <Link href="/contact#contact-form" className="sv-btn">Talk to Us</Link>
          </Reveal>
        </Container>
      </section>

      {/* ---------- 4 · Value and ongoing costs ---------- */}
      <section className="sv-panel sv-p-stack" aria-labelledby="pp-value-title">
        <Container>
          <Reveal className="sv-head">
            <h2 id="pp-value-title" className="heading-font sv-h2">Look Beyond the Upfront Price</h2>
            <p className="body-font sv-sub">Understand what is included, what costs extra and how your website will be supported after launch.</p>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <div className="grid gap-4">
              {VALUE_CARDS.map((card) => (
                <article key={card.title} className="sv-card pp-value-card">
                  <h3 className="heading-font sv-card-title">{card.title}</h3>
                  <p className="body-font sv-card-text">{card.text}</p>
                </article>
              ))}
            </div>
            <div className="sv-card pp-value-card">
              <h3 className="heading-font sv-card-title">Clarity Before You Commit</h3>
              <ul className="mt-6 grid gap-4">
                {QUOTE_CHECKLIST.map((item) => (
                  <li key={item} className="body-font flex items-start gap-3 leading-relaxed">
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/contact#contact-form" className="sv-btn mt-7">Request a Quote</Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- 5 · Pricing FAQ ---------- */}
      <section className="sv-panel sv-p-proof" aria-labelledby="pp-faq-title">
        <Container>
          <div className="sv-split">
            <Reveal className="sv-split-head">
              <h2 id="pp-faq-title" className="heading-font sv-h2">Questions about pricing.</h2>
              <p className="body-font sv-sub">
                Have a different question? <Link href="/contact#contact-form" className="pp-inline">Send your project brief</Link> and we can discuss it.
              </p>
            </Reveal>
            <Reveal delay={90}>
              <div className="pp-faq">
                {FAQ.map((f) => (
                  <details key={f.q} className="pp-q">
                    <summary className="heading-font">
                      {f.q}
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                        <path d="M8 3v10M3 8h10" />
                      </svg>
                    </summary>
                    <p className="body-font sv-card-text">{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
