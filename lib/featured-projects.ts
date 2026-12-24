/**
 * ALL projects shown on the Portfolio page and on their own pages (/portfolio/<slug>).
 * Documented case studies are large featured cards; shorter project entries are smaller cards.
 * Every card and every project page reads from this one file, so edit text here.
 *
 * Publish only approved logos or flattened screenshots with fictional demonstration data.
 * Keep original client captures outside public/ and deployed assets.
 * Only confirmed client projects belong in this file. Keep proposed work elsewhere.
 * Vastaad's listed project details and the scope of Rudra, Kanushree and Adinath
 * were confirmed by the site owner on 9 December 2026.
 */

export type FeatureIcon = "grid" | "lock" | "devices" | "heart" | "cart" | "bolt" | "users" | "star";

export type Work = {
  slug: string; // the project page is /portfolio/<slug>
  name: string;
  subtitle: string; // one line under the name
  tags: string[]; // small pills, e.g. "Web Design"
  summary: string; // 1 to 3 sentences (card + page hero)
  homepageProof: string; // confirmed functionality shown below the homepage carousel
  stack: string[]; // tools shown as chips on the big card
  image?: string; // main visual (logo or photo) on cards and the page hero
  image2?: string; // optional phone screen shown in front on the big card
  liveUrl?: string; // public URL confirmed by the site owner; omit private links
  enquiryService?: "custom-software" | "website-development";
  caseStudy: boolean; // true only when the requirement and delivered work are documented
  serviceSlugs: string[];
  reviewId?: string; // supplied public review associated with this client
  theme: {
    light: boolean; // big card only: true = light card with the photo on the left
    dark: string; // deep colour: card / page background and buttons
    b1: string; // bright accent
    b2: string; // second accent
  };
  /* ---- the project page (/portfolio/<slug>) ---- */
  detail: {
    overview: string;
    challenge: string[]; // 3 short lines
    solution: string[]; // 3 short lines
    design: { text: string; images: [string?, string?] }; // [laptop / wide, phone / tall]
    features: { title: string; text: string; icon: FeatureIcon }[]; // 4
    tech: { name: string; role: string }[]; // 4 (top strip and "Technologies used")
    gallery: { src: string; alt: string }[]; // approved screenshots only
    results: { text: string; stats: { value: string; label: string }[] }; // 4 stats
  };
};

export const WORKS: Work[] = [
  /* ---------------- documented case studies ---------------- */
  {
    slug: "rudra-arts",
    name: "Rudra Arts & Handicrafts",
    subtitle: "E-commerce website and business management system",
    tags: ["E-commerce", "Business Software"],
    summary: "An e-commerce website and a business management system for Rudra Arts & Handicrafts LLP.",
    homepageProof: "The public site presents handcrafted products and individual product pages. A separate system supports internal business management.",
    stack: [],
    image: "/portfolio/logos/rudra-arts.png",
    liveUrl: "https://www.rudraartsandhandicrafts.in/",
    enquiryService: "custom-software",
    caseStudy: true,
    serviceSlugs: ["product-engineering", "website-development"],
    theme: { light: true, dark: "#2b1f5c", b1: "#8b6bff", b2: "#c9b8ff" },
    detail: {
      overview: "Rudra Arts & Handicrafts LLP presents and sells handcrafted products inspired by Indian history and heritage. The project covered both its public e-commerce website and a separate system for managing the business.",
      challenge: ["Present the handcrafted product range online", "Support online commerce", "Provide a system for managing the business"],
      solution: ["E-commerce website with product pages", "Brand and product information on the public site", "A separate business management system"],
      design: { text: "The live site uses product imagery and heritage-led copy to give context to the craft and the items on display.", images: [undefined, undefined] },
      features: [
        { title: "E-commerce website", text: "The public site presents products for online customers.", icon: "cart" },
        { title: "Product pages", text: "Visitors can explore individual handcrafted items.", icon: "grid" },
        { title: "Business management", text: "A separate system supports the business's internal operations.", icon: "devices" },
        { title: "Brand story", text: "The public site introduces the craft and the business.", icon: "heart" },
      ],
      tech: [],
      gallery: [],
      results: { text: "", stats: [] },
    },
  },
  {
    slug: "vastaad",
    name: "Vastaad",
    subtitle: "Traditional Indian Fitness Equipment",
    tags: ["E-commerce", "Web Design"],
    summary:
      "An e-commerce platform for traditional Indian akhada fitness equipment like mudgar, gada, nal and push-up patti. Built with Next.js, Tailwind and Framer Motion.",
    homepageProof: "Shoppers can browse traditional fitness equipment by product, use the cart and continue to checkout.",
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    image: "/portfolio/logos/vastaad.png",
    liveUrl: "https://vastaad.com/",
    enquiryService: "website-development",
    caseStudy: true,
    serviceSlugs: ["website-development"],
    theme: { light: false, dark: "#24150e", b1: "#c27a3c", b2: "#7a4a2a" },
    detail: {
      overview:
        "Vastaad offers traditional Indian strength-training equipment, including mudgar, gada and push-up patti. Its online store gives shoppers product information alongside the brand's akhada heritage.",
      challenge: [
        "Modernize a traditional concept for a digital audience",
        "Showcase unique products with rich cultural context",
        "Create a seamless shopping experience",
      ],
      solution: [
        "Clean and minimal design with earthy tones",
        "Immersive product visuals and 3D elements",
        "Smooth e-commerce flow with modern UI/UX",
      ],
      design: {
        text: "We focused on creating a bold yet clean visual language that reflects strength, tradition and authenticity. The design uses warm earthy tones, large product visuals and simple navigation to guide users effortlessly.",
        images: [undefined, undefined],
      },
      features: [
        { title: "Product Categories", text: "Mudgar, Gada, Nal, Push-up Patti", icon: "grid" },
        { title: "Secure Checkout", text: "Fast & safe payment options", icon: "lock" },
        { title: "Responsive Design", text: "Seamless on all devices", icon: "devices" },
        { title: "Wishlist & Cart", text: "Easy shopping experience", icon: "heart" },
      ],
      tech: [
        { name: "Next.js", role: "Frontend" },
        { name: "React", role: "Library" },
        { name: "Tailwind CSS", role: "Styling" },
        { name: "Framer Motion", role: "Animations" },
      ],
      gallery: [],
      results: { text: "", stats: [] },
    },
  },
  {
    slug: "kanushree-wooden-arts",
    name: "Kanushree Wooden Arts",
    subtitle: "Semi e-commerce website",
    tags: ["Website", "Semi e-commerce"],
    summary: "A semi e-commerce website for Kanushree Wooden Arts.",
    homepageProof: "The delivered site gives Kanushree Wooden Arts a semi e-commerce presence for its products.",
    stack: [],
    image: "/portfolio/logos/kanushree-wooden-arts.png",
    liveUrl: "https://www.kanushreewoodenarts.com/",
    enquiryService: "website-development",
    caseStudy: false,
    serviceSlugs: ["website-development"],
    reviewId: "kanushree-wooden-art",
    theme: { light: false, dark: "#150f33", b1: "#7a5cff", b2: "#c36bff" },
    detail: {
      overview: "Enclecta built a semi e-commerce website for Kanushree Wooden Arts.",
      challenge: [],
      solution: [],
      design: { text: "", images: [undefined, undefined] },
      features: [],
      tech: [],
      gallery: [],
      results: { text: "", stats: [] },
    },
  },
  {
    slug: "adinath-healing-pune",
    name: "Adinath Healing Pune",
    subtitle: "Landing page, payment gateway and dashboard",
    tags: ["Landing Page", "Payments", "Dashboard"],
    summary: "A landing page with payment gateway integration and a dashboard for Adinath Healing Pune.",
    homepageProof: "The project includes a landing page, payment gateway integration and a separate dashboard.",
    stack: [],
    image: "/portfolio/logos/adinath-healing-pune.png",
    liveUrl: "https://www.adinathhealingpune.com/",
    enquiryService: "website-development",
    caseStudy: false,
    serviceSlugs: ["website-development"],
    theme: { light: false, dark: "#10243a", b1: "#3fa2ff", b2: "#6bd0ff" },
    detail: {
      overview: "Enclecta built a landing page, integrated a payment gateway and developed a dashboard for Adinath Healing Pune. The public link opens the website; the dashboard is not publicly linked.",
      challenge: [],
      solution: [],
      design: { text: "", images: [undefined, undefined] },
      features: [
        { title: "Landing page", text: "A public page for Adinath Healing Pune.", icon: "devices" },
        { title: "Payment gateway", text: "Payment functionality integrated into the project.", icon: "lock" },
        { title: "Dashboard", text: "A separate dashboard built as part of the project.", icon: "grid" },
      ],
      tech: [],
      gallery: [],
      results: { text: "", stats: [] },
    },
  },
];

export const PUBLISHED_WORKS = WORKS;
export const FEATURED = PUBLISHED_WORKS.filter((work) => work.caseStudy);
export const OTHERS = PUBLISHED_WORKS.filter((work) => !work.caseStudy);

export const getWork = (slug: string) => PUBLISHED_WORKS.find((w) => w.slug === slug);
/** the project after this one (wraps around to the first) */
export const nextWork = (slug: string) => {
  const i = PUBLISHED_WORKS.findIndex((w) => w.slug === slug);
  return PUBLISHED_WORKS[(i + 1) % PUBLISHED_WORKS.length];
};

/** "Technologies we work with" (the two moving rows). Edit freely. */
export const TECH = [
  "Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS",
  "Framer Motion", "GSAP", "Node.js", "HTML", "CSS",
];
