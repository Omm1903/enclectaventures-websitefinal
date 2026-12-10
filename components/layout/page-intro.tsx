import type { ReactNode } from "react";
import Link from "next/link";
import Container from "./container";
import HeroSky from "@/components/services/services-hero-sky";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  art?: ReactNode;
  action?: { label: string; href: string };
};

export default function PageIntro({ eyebrow, title, description, art, action }: PageIntroProps) {
  return (
    <section className="sv-panel sv-p-hero sv-p-compact" aria-labelledby="sv-hero-title" data-no-reveal>
      <HeroSky />
      {art}
      <Container className="sv-compact-inner">
        <span className="sv-pill">{eyebrow}</span>
        <h1 id="sv-hero-title" className="heading-font sv-compact-title">{title}</h1>
        <p className="body-font sv-compact-lead">{description}</p>
        {action && <Link href={action.href} className="sv-btn sv-compact-action">{action.label}</Link>}
      </Container>
    </section>
  );
}
