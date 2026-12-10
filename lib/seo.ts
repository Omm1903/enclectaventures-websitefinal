import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

/** Keep each page's existing copy while applying the same URL and social rules. */
export function pageMetadata(path: string, title: string, description: string, absoluteTitle = false): Metadata {
  const url = siteConfig.url ? `${siteConfig.url}${path === "/" ? "" : path}` : undefined;
  const image = siteConfig.url ? `${siteConfig.url}/brand/social-card.png` : undefined;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      ...(url ? { url } : {}),
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: siteConfig.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function breadcrumbData(items: { name: string; path: string }[]) {
  if (!siteConfig.url) return undefined;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
