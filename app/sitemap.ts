import type { MetadataRoute } from "next";
import { PUBLISHED_WORKS } from "@/lib/featured-projects";
import { SERVICES } from "@/lib/services-data";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.indexable || !siteConfig.url) return [];
  const paths = [
    "/", "/about", "/services", "/portfolio", "/pricing", "/careers", "/contact", "/privacy", "/terms",
    ...SERVICES.map(({ slug }) => `/services/${slug}`),
    ...PUBLISHED_WORKS.map(({ slug }) => `/portfolio/${slug}`),
  ];
  return paths.map((path) => ({ url: `${siteConfig.url}${path === "/" ? "" : path}` }));
}
