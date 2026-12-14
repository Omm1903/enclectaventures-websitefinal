/**
 * Single source of truth for site-wide content used by the header,
 * footer and metadata. Update once, every surface follows.
 */

const configuredEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "enclecta@gmail.com";
const configuredPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "";
const phoneDigits = configuredPhone.replace(/\D/g, "");
const showEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(configuredEmail) &&
  (configuredEmail.toLowerCase() !== "hello@enclecta.com" || process.env.NEXT_PUBLIC_CONTACT_EMAIL_VERIFIED === "true");

/** Only a confirmed, public HTTPS origin may appear in canonical or social URLs. */
const CONFIRMED_SITE_URL = "https://www.enclecta.in";

function productionUrl(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.port || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash ||
      host === "localhost" || host.endsWith(".localhost") ||
      host === "vercel.app" || host.endsWith(".vercel.app") ||
      host === "127.0.0.1" || host === "0.0.0.0" ||
      /^\d+(?:\.\d+){3}$/.test(host) || host.startsWith("[")) return undefined;
    return url.origin === CONFIRMED_SITE_URL ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

const environment = process.env.VERCEL_ENV ?? process.env.SITE_ENV ?? "preview";
const configuredUrl = productionUrl(process.env.NEXT_PUBLIC_SITE_URL);
// Production always uses the confirmed www origin; a stale local/root URL cannot become canonical.
const url = environment === "production" ? configuredUrl ?? CONFIRMED_SITE_URL : configuredUrl;

export const siteConfig = {
  name: "Enclecta Ventures LLP",
  tagline: "Industrial Software, Custom Software, SaaS & AI Automation",
  description:
    "Pune-based technology solutions for businesses in India and internationally: industrial software, custom business software, SaaS development and AI automation.",
  url,
  indexable: environment === "production" && url === CONFIRMED_SITE_URL,
  email: showEmail ? configuredEmail : "",
  phone: phoneDigits.length >= 7 && phoneDigits.length <= 15 && !/^0+$/.test(phoneDigits.replace(/^91/, "")) ? configuredPhone : "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS?.trim() ?? "",
} as const;

export type NavLink = { label: string; href: string };

export const mainNav: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Career", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** Footer columns that are plain page links. The "Our Services" column is built in
 *  components/layout/footer.tsx straight from lib/services-data.ts, so a new service
 *  appears in the footer, the header menu and /services automatically. */
export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Pricing", href: "/pricing" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case Studies", href: "/portfolio" },
      { label: "Pricing", href: "/pricing" },
      { label: "Discuss Your Project", href: "/contact#contact-form" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

/** Required legal pages, shown in the footer's bottom bar. */
export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

/** Public profile linked from Enclecta's own company post. */
export const socialLinks: NavLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/enclecta" },
];
