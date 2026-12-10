import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/portfolio/project-detail";
import { PUBLISHED_WORKS, getWork } from "@/lib/featured-projects";
import { breadcrumbData, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PUBLISHED_WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = getWork((await params).slug);
  return w ? pageMetadata(`/portfolio/${w.slug}`, `${w.name} ${w.caseStudy ? "Case Study" : "Project"}`, w.summary) : {};
}

export default async function ProjectPage({ params }: Props) {
  const w = getWork((await params).slug);
  if (!w) notFound();
  const breadcrumbs = breadcrumbData([
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: w.name, path: `/portfolio/${w.slug}` },
  ]);
  // key remounts the page (and its motion) when moving between projects
  return <>
    {breadcrumbs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />}
    <ProjectDetail key={w.slug} work={w} />
  </>;
}
