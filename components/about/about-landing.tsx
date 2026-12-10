import Link from "next/link";
import Container from "@/components/layout/container";
import Reveal from "@/components/ui/reveal";
import HeroSky from "@/components/services/services-hero-sky";
import ServicesMotion from "@/components/services/services-motion";
import Ico from "@/components/services/service-icons";
import AboutHeroArt from "./about-hero-art";
import AboutTitle from "./about-title";
import CtaArt from "@/components/services/cta-art";
import "@/components/services/services-landing.css"; // same palette, hero, cards and 3D tilt as /services
import "./about.css";

/* =========================================================
   Page = hero, company focus, approach, capabilities, delivery process and CTA.
   The hero, colours, cards and motion are shared with the services page (services-landing.css, ServicesMotion).
   ========================================================= */

type Tone = "orange" | "blue" | "pink" | "violet" | "yellow" | "navy";

const WHO = [
  "Based in Pune, Maharashtra, Enclecta Ventures LLP works with businesses in India and internationally. We build industrial software, custom business applications, SaaS platforms for clients and AI automation, alongside websites and e-commerce sites.",
  "We begin with the people who will use the software, the work they do today and the systems it needs to connect. From there, we define the first useful release, review working versions and plan handover and support with the client.",
];

const FACTS: { icon: string; label: string; value: string }[] = [
  { icon: "map", label: "Based in", value: "Pune, Maharashtra" },
  { icon: "layers", label: "What we build", value: "Business software and digital products" },
  { icon: "users", label: "Where we start", value: "Your users and workflows" },
];

const VISION = {
  title: "Our vision",
  text: "To make useful software easier for businesses to plan, build and improve.",
};
const MISSION = {
  title: "Our mission",
  text: "To connect business needs with practical software, clear scope and considered delivery.",
};

const VALUES: { title: string; text: string; tone: Tone; icon: string }[] = [
  { title: "Understand the work", text: "Start with the users, current process and decisions the software must support.", tone: "violet", icon: "pen" },
  { title: "Define the scope", text: "Agree which workflows and integrations belong in the first release.", tone: "blue", icon: "shield" },
  { title: "Review together", text: "Use working versions and client feedback to check the build against its brief.", tone: "orange", icon: "check" },
  { title: "Plan handover", text: "Discuss documentation, access and future support as part of delivery.", tone: "pink", icon: "bulb" },
];

/* each card opens its service page, so the slug MUST match `slug` in lib/services-data.ts */
const CAPS: { slug: string; title: string; text: string; tone: Tone; icon: string }[] = [
  { slug: "industrial-software", title: "Industrial Software", text: "Production, inventory, quotations, billing and reporting for industrial workflows.", tone: "blue", icon: "gear" },
  { slug: "product-engineering", title: "Custom Business Software", text: "Applications and integrations shaped around your team's work.", tone: "violet", icon: "code" },
  { slug: "saas-development", title: "SaaS Development", text: "A development service for clients building platforms for their customers.", tone: "pink", icon: "layers" },
  { slug: "ai-automation", title: "AI & Automation", text: "Explore repetitive tasks that could benefit from automation and human review.", tone: "yellow", icon: "sparkle" },
  { slug: "data-analytics", title: "Data & Analytics", text: "Bring operational data together for useful reports and dashboards.", tone: "navy", icon: "chart" },
  { slug: "website-development", title: "Websites & E-commerce", text: "Company sites and stores that help people enquire, browse and buy.", tone: "orange", icon: "code" },
  { slug: "social-media-management", title: "Social Media Management", text: "Plan content and reporting around channels your customers use.", tone: "pink", icon: "megaphone" },
];

const PROMISES = [
  { title: "Understand the workflow", text: "Review users, current systems and the problem before settling the scope." },
  { title: "Review as we build", text: "Agree when working versions should be reviewed and who gives feedback." },
  { title: "Plan the next stage", text: "Discuss handover, support and future improvements before launch." },
];

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
  </svg>
);

export default function AboutLanding() {
  return (
    <div className="sv-page ab-page">
      <ServicesMotion />

      {/* ---------- 1 · Hero (same as /services: sky, glowing hub, giant title) ---------- */}
      <section className="sv-panel sv-p-hero" aria-labelledby="sv-hero-title" data-no-reveal>
        <HeroSky />
        <AboutHeroArt />
        <div className="sv-hero-top">
          <span className="sv-pill">Enclecta Ventures</span>
          <p className="body-font sv-hero-lead">
            Software and digital services shaped around the work your business needs to do.
          </p>
        </div>

        <div className="sv-hero-bottom">
          <AboutTitle />
          <a href="#ab-who" className="sv-scroll">
            Scroll to explore
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
            </svg>
          </a>
        </div>
      </section>

      {/* ---------- 2 · Who we are ---------- */}
      <section className="sv-panel sv-p-services" id="ab-who" aria-labelledby="ab-who-title">
        <Container>
          <div className="ab-who">
            <Reveal className="ab-who-copy">
              <span className="sv-pill">Who we are</span>
              <h2 id="ab-who-title" className="heading-font sv-h2">
                Software starts with the work behind it.
              </h2>
              {WHO.map((t) => (
                <p key={t} className="body-font sv-sub ab-wide">{t}</p>
              ))}
            </Reveal>
            <Reveal delay={90} className="ab-who-side">
              <div className="ab-who-card">
                <i className="ab-orb ab-orb-a" aria-hidden="true" />
                <i className="ab-orb ab-orb-b" aria-hidden="true" />
                <ul className="ab-facts">
                  {FACTS.map((f) => (
                    <li key={f.label}>
                      <span className="ab-fact-ic"><Ico name={f.icon} /></span>
                      <span>
                        <small className="body-font">{f.label}</small>
                        <strong className="heading-font">{f.value}</strong>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- 4 · Vision, mission and values ---------- */}
      <section className="sv-panel sv-p-stack" aria-labelledby="ab-vm-title">
        <Container>
          <Reveal className="sv-head">
            <h2 id="ab-vm-title" className="heading-font sv-h2">
              Where we are headed, and how we get there.
            </h2>
            <p className="body-font sv-sub">
              Two ideas guide every decision we make, backed by four values we hold ourselves to.
            </p>
          </Reveal>

          <div className="ab-vm">
            {[
              { ...VISION, icon: "target", tone: "violet" as Tone },
              { ...MISSION, icon: "rocket", tone: "blue" as Tone },
            ].map((b, i) => (
              <Reveal key={b.title} delay={i * 90} className="h-full">
                <article className="ab-big">
                  <span className={`sv-tile sv-tile-${b.tone}`}><Ico name={b.icon} /></span>
                  <h3 className="heading-font ab-big-title">{b.title}</h3>
                  <p className="body-font sv-card-text">{b.text}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="ab-values">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 70} className="h-full">
                <article className="ab-value">
                  <span className={`sv-tile sv-tile-${v.tone}`}><Ico name={v.icon} /></span>
                  <h3 className="heading-font sv-card-title">{v.title}</h3>
                  <p className="body-font sv-card-text">{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- 5 · Capabilities (cards open the service pages) ---------- */}
      <section className="sv-panel sv-p-proof" aria-labelledby="ab-caps-title">
        <Container>
          <Reveal className="sv-head">
            <h2 id="ab-caps-title" className="heading-font sv-h2">
              What we build for clients.
            </h2>
            <p className="body-font sv-sub">
              Explore the services we can scope for your business. Each card explains the work it can cover.
            </p>
          </Reveal>
          <div className="sv-grid ab-caps-grid">
            {CAPS.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 90} className="h-full">
                <article className={`sv-card sv-card-${s.tone}`}>
                  <span className={`sv-tile sv-tile-${s.tone}`}><Ico name={s.icon} /></span>
                  <h3 className="heading-font sv-card-title">{s.title}</h3>
                  <p className="body-font sv-card-text">{s.text}</p>
                  <Link href={`/services/${s.slug}`} className="sv-card-go" aria-label={`Learn more about ${s.title}`}>
                    <Arrow />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- 6 · How we work ---------- */}
      <section className="sv-panel sv-p-services" aria-labelledby="ab-proof-title">
        <Container>
          <Reveal className="sv-head">
            <h2 id="ab-proof-title" className="heading-font sv-h2">
              What working with us looks like.
            </h2>
          </Reveal>
          <div className="sv-promises">
            {PROMISES.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="sv-promise">
                  <h3 className="heading-font sv-card-title">{p.title}</h3>
                  <p className="body-font sv-card-text">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- 7 · CTA ---------- */}
      <section className="sv-panel sv-p-cta" aria-labelledby="sv-cta-title">
        <Container>
          <Reveal className="sv-cta ca-cta">
            <div className="ca-cta-copy">
              <h2 id="sv-cta-title" className="heading-font sv-cta-title">
                Let&rsquo;s build something together.
              </h2>
              <p className="body-font sv-sub">
                Tell us about the workflow, product or site you need and the systems it must work with.
              </p>
              <div className="ab-cta-row">
                <Link href="/contact#contact-form" className="sv-btn">
                    Discuss Your Project <Arrow />
                </Link>
                <Link href="/portfolio" className="ab-ghost body-font">
                  See our work
                </Link>
              </div>
            </div>

            <CtaArt icon="rocket" chips={[["bolt", "Project discussion"], ["shield", "Scope review"], ["refresh", "Build plan"], ["heart", "Handover"]]} />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
