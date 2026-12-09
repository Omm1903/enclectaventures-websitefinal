import type { ContactValues } from "./contact";

export type DeliveryConfig = { apiKey: string; from: string; to: string };

export function deliveryConfig(env: Record<string, string | undefined>): DeliveryConfig | null {
  const apiKey = env.RESEND_API_KEY?.trim();
  const from = env.CONTACT_FROM_EMAIL?.trim();
  const to = env.CONTACT_TO_EMAIL?.trim();
  return apiKey && from && to ? { apiKey, from, to } : null;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function deliverContact(
  values: ContactValues,
  config: DeliveryConfig,
  fetcher: typeof fetch = fetch,
): Promise<string> {
  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email || "Not supplied"],
    ["Phone", values.phone || "Not supplied"],
    ["Company", values.company || "Not supplied"],
    ["Service", values.service],
    ["Budget", values.budget || "Not supplied"],
  ];
  const response = await fetcher("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      ...(values.email ? { reply_to: values.email } : {}),
      subject: `New project enquiry from ${values.name} · ${values.service}`,
      text: rows.map(([label, value]) => `${label}: ${value}`).join("\n") + `\n\n${values.message}`,
      html: `<table cellpadding="6" style="font-family:system-ui,sans-serif;font-size:15px">${rows.map(([label, value]) => `<tr><td><b>${label}</b></td><td>${escapeHtml(value)}</td></tr>`).join("")}</table><p style="font-family:system-ui,sans-serif;font-size:15px;white-space:pre-wrap">${escapeHtml(values.message)}</p>`,
    }),
  });
  if (!response.ok) throw new Error(`Email provider rejected the enquiry (${response.status}).`);
  const result: unknown = await response.json().catch(() => null);
  if (!result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string" || !result.id) {
    throw new Error("Email provider did not confirm acceptance.");
  }
  return result.id;
}
