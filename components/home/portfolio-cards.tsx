/* =========================================================
   PORTFOLIO CARDS (homepage carousel)
   The carousel shows the same published projects as the /portfolio page. They come from lib/featured-projects.ts
   (WORKS), so a name, tag, photo or colour changed there changes here too, and every card opens its own
   page: /portfolio/<slug>.
   <Mock> is the preview inside each card: the project photo when one is set, otherwise a coloured
   placeholder built from the project's own theme colours (the same colours as its /portfolio card).
   ========================================================= */

import Image from "next/image";
import { PUBLISHED_WORKS } from "@/lib/featured-projects";
import { getService } from "@/lib/services-data";

export type Project = {
  id: string;
  title: string;
  tags: string[];
  href: string;
  colors: [string, string, string]; // [deep, bright, soft]
  image?: string;
  proof: string;
  serviceHref?: string;
  serviceName?: string;
};

export const PROJECTS: Project[] = PUBLISHED_WORKS.map((w) => ({
  id: w.slug,
  title: w.name,
  // projects with no tags yet fall back to their one-line subtitle
  tags: w.tags.length > 0 ? w.tags : [w.subtitle],
  href: `/portfolio/${w.slug}`,
  colors: [w.theme.dark, w.theme.b1, w.theme.b2],
  image: w.image,
  proof: w.homepageProof,
  serviceHref: w.serviceSlugs[0] ? `/services/${w.serviceSlugs[0]}` : undefined,
  serviceName: w.serviceSlugs[0] ? getService(w.serviceSlugs[0])?.name : undefined,
}));

/* ---------- preview (sizes use cqw = % of card width) ---------- */

export function Mock({ p }: { p: Project }) {
  const [deep, b1, b2] = p.colors;

  if (p.image) {
    const isLogo = p.image.startsWith("/portfolio/logos/");
    return <Image src={p.image} alt={`${p.title} ${isLogo ? "logo" : "preview"}`} width={640} height={400} sizes="(max-width: 768px) 80vw, 40vw" className={`h-full w-full ${isLogo ? "bg-white object-contain" : "object-cover"}`} />;
  }

  // Use a typographic cover until a real project image is available.
  return (
    <div
      className="relative flex h-full flex-col overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${deep}, color-mix(in srgb, ${b1} 50%, ${deep}))` }}
    >
      <span aria-hidden="true" className="absolute -right-[10cqw] -top-[14cqw] h-[40cqw] w-[40cqw] rounded-full blur-[7cqw]" style={{ background: b1, opacity: 0.55 }} />
      <span aria-hidden="true" className="absolute -bottom-[14cqw] -left-[10cqw] h-[32cqw] w-[32cqw] rounded-full blur-[7cqw]" style={{ background: b2, opacity: 0.35 }} />

      <div className="relative flex flex-1 flex-col items-center justify-center gap-[2cqw] p-[4cqw] text-center text-white">
        <span className="heading-font text-[length:8cqw] font-bold leading-tight">{p.title}</span>
        <span className="body-font text-[length:3cqw] opacity-80">{p.tags.join(" / ")}</span>
      </div>
    </div>
  );
}
