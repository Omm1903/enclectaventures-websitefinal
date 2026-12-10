import Link from "next/link";
import Container from "@/components/layout/container";
import Reveal from "@/components/ui/reveal";
import Button from "@/components/ui/button";
import Ico from "@/components/services/service-icons";
import HeroSky from "@/components/services/services-hero-sky";
import ServicesMotion from "@/components/services/services-motion";
import PricingHeroArt from "./pricing-hero-art";
import PricingTitle from "./pricing-title";
import { PricingInclusions, PricingScopeNote, QuoteCards } from "./quote-options";
import "@/components/services/services-landing.css"; /* hero, card, button and palette styles are shared with /services */
import "./pricing-page.css";

const WEBSITE_RISKS = [
  { title: "Missing SEO Setup", text: "No clear page structure, metadata or search setup.", icon: "search" },
  { title: "Slow & Poorly Built", text: "Heavy pages, broken forms and weak mobile usability.", icon: "bolt" },
  { title: "Hidden Charges", text: "Essential features and fixes charged after payment.", icon: "doc" },
  { title: "No Access or Support", text: "Domain, code or account access withheld.", icon: "shield" },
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

      {/* ---------- 4 · Website quote risks and illustrative costs ---------- */}
      <section className="sv-panel sv-p-stack pp-scam" aria-labelledby="pp-scam-title">
        <Container>
          <Reveal className="pp-scam-head">
            <span className="body-font pp-scam-badge"><Ico name="shield" /> BUSINESS SCAM ALERT</span>
            <h2 id="pp-scam-title" className="heading-font sv-h2">Avoid Website Development Scams</h2>
            <p className="heading-font pp-scam-accent">Cheap Can Cost More.</p>
            <p className="body-font pp-scam-description">
              Beware of misleading ₹2,999 website offers with hidden charges, missing features or withheld access. Check the scope, SEO setup, loading speed and support before you pay.
            </p>
            <p className="body-font pp-scam-qualifier">A low price alone does not indicate fraud.</p>
          </Reveal>
          <Reveal>
            <ul className="pp-scam-cards">
              {WEBSITE_RISKS.map((risk) => (
                <li key={risk.title} className="pp-scam-card">
                  <span className="pp-scam-icon"><Ico name={risk.icon} /></span>
                  <h3 className="heading-font">{risk.title}</h3>
                  <p className="body-font">{risk.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="pp-scam-breakdown">
            <p className="body-font pp-scam-example">Illustrative Example</p>
            <h3 className="heading-font">How the Cheap-Website Trap Adds Up</h3>
            <dl className="body-font pp-scam-costs">
              <div><dt>Advertised offer</dt><dd>₹2,999</dd></div>
              <div><dt>Undisclosed add-ons</dt><dd>₹12,000</dd></div>
              <div><dt>Fixing unfinished work</dt><dd>₹8,000</dd></div>
              <div><dt>Rebuilding the website</dt><dd>₹62,000</dd></div>
              <div className="pp-scam-total"><dt>Illustrative total (rounded)</dt><dd>≈ ₹85,000</dd></div>
            </dl>
            <p className="body-font pp-scam-note">Example only. Actual costs vary.</p>
          </Reveal>
          <Reveal className="pp-scam-closing">
            <p className="heading-font">Avoid the trap. Choose a reliable technology provider.</p>
            <Button href="/contact?service=website-development#contact-form" variant="primary" size="lg">Get a Professional Quote</Button>
          </Reveal>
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
