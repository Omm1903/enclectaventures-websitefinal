/**
 * Shared by the contact form (browser) and /api/contact (server),
 * so both check the exact same rules and offer the exact same options.
 */

export const SERVICE_OPTIONS = [
  "Industrial & Manufacturing Software",
  "Custom Software Development",
  "SaaS Development",
  "AI & Workflow Automation",
  "Websites & E-commerce",
  "Data & Analytics",
  "Social Media Management",
  "Not sure yet",
] as const;

export const SERVICE_FROM_SLUG: Record<string, (typeof SERVICE_OPTIONS)[number]> = {
  "industrial-software": "Industrial & Manufacturing Software",
  "product-engineering": "Custom Software Development",
  "custom-software": "Custom Software Development",
  "saas-development": "SaaS Development",
  "ai-automation": "AI & Workflow Automation",
  "website-development": "Websites & E-commerce",
  "data-analytics": "Data & Analytics",
  "social-media-management": "Social Media Management",
};

export const MESSAGE_MAX = 2000;

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const EMPTY_CONTACT: ContactValues = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim();
  const phoneDigits = v.phone.replace(/\D/g, "");

  if (!name) e.name = "Enter your name.";
  else if (name.length < 2) e.name = "Your name needs at least 2 characters.";
  else if (name.length > 80) e.name = "Keep your name under 80 characters.";

  if (!v.email.trim() && !v.phone.trim()) {
    e.email = "Add an email or phone number so we can reach you.";
    e.phone = "Add a phone number or email so we can reach you.";
  } else if (v.email.trim() && !EMAIL_RE.test(v.email.trim())) {
    e.email = "Enter a valid email, like name@company.com.";
  }

  // phone is optional, but if it is filled in it must look like a phone number
  if (v.phone.trim()) {
    if (!/^[+()\d\s-]+$/.test(v.phone.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      e.phone = "Enter a valid phone number, or leave it empty.";
    }
  }

  if (v.company.trim().length > 100) e.company = "Keep this under 100 characters.";

  if (!v.service) e.service = "Choose a service or Not sure yet.";
  else if (!SERVICE_OPTIONS.includes(v.service as (typeof SERVICE_OPTIONS)[number])) e.service = "Choose a listed service.";

  if (v.budget.trim().length > 100) e.budget = "Keep this under 100 characters.";

  const msg = v.message.trim();
  if (!msg) e.message = "Tell us a little about your project.";
  else if (msg.length < 10) e.message = "Add a few more words (at least 10 characters).";
  else if (msg.length > MESSAGE_MAX) e.message = `Keep your message under ${MESSAGE_MAX} characters.`;

  return e;
}
