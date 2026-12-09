import { NextResponse } from "next/server";
import { validateContact, type ContactValues } from "@/lib/contact";
import { deliverContact, deliveryConfig } from "@/lib/contact-delivery";

export const runtime = "nodejs";

/* Basic per-instance limiter for repeated submissions. */
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const MAX_HITS = 5;
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "That request could not be read." }, { status: 400 });
  }

  // A honeypot response must never be mistaken for confirmed delivery.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: false, message: "This enquiry could not be accepted." }, { status: 400 });
  }

  const str = (key: string) => (typeof body[key] === "string" ? (body[key] as string) : "");
  const values: ContactValues = {
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    company: str("company"),
    service: str("service"),
    budget: str("budget"),
    message: str("message"),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, message: "Please fix the highlighted fields.", errors }, { status: 400 });
  }

  const config = deliveryConfig(process.env);
  if (!config) {
    return NextResponse.json(
      { ok: false, message: "The enquiry form is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many messages from this connection. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  try {
    await deliverContact({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      company: values.company.trim(),
      budget: values.budget.trim(),
      message: values.message.trim(),
    }, config);
    return NextResponse.json({ ok: true, message: "Your enquiry was accepted." });
  } catch (error) {
    console.error("[contact] delivery failed:", error);
    return NextResponse.json(
      { ok: false, message: "Your message was not sent. Please try again later." },
      { status: 502 },
    );
  }
}
