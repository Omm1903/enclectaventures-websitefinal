import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/services/service-detail";
import { SERVICES, getService } from "@/lib/services-data";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.name, description: s.heroText } : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.heroText,
    provider: { "@type": "Organization", name: siteConfig.name },
  };
  // key remounts the page (and its motion) when moving between services
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }} />
    <ServiceDetail key={s.slug} service={s} />
  </>;
}
