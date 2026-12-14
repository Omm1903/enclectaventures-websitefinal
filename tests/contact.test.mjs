import assert from "node:assert/strict";
import test from "node:test";
import { EMPTY_CONTACT, SERVICE_FROM_SLUG, SERVICE_OPTIONS, validateContact } from "../lib/contact.ts";
import { deliverContact, deliveryConfig } from "../lib/contact-delivery.ts";
import { PRICING_OPTIONS, pricingEnquiryHref } from "../components/home/pricing-data.ts";

const sample = {
  ...EMPTY_CONTACT,
  name: "Test Enquirer",
  phone: "+91 98765 43210",
  service: "Industrial & Manufacturing Software",
  message: "We need to connect production and inventory records.",
};
const config = { apiKey: "test-key", from: "Test Sender <sender@example.test>", to: "inbox@example.test" };

test("email or phone is required, and provided methods must be valid", () => {
  assert.deepEqual(validateContact(sample), {});
  assert.deepEqual(validateContact({ ...sample, phone: "", email: "buyer@example.test" }), {});
  const missing = validateContact({ ...sample, phone: "", email: "" });
  assert.ok(missing.email && missing.phone);
  assert.ok(validateContact({ ...sample, phone: "invalid" }).phone);
  assert.ok(validateContact({ ...sample, email: "bad address" }).email);
  assert.ok(validateContact({ ...sample, service: "Unknown service" }).service);
});

test("active service routes map to selectable enquiry choices", () => {
  assert.equal(SERVICE_FROM_SLUG["industrial-software"], "Industrial & Manufacturing Software");
  assert.equal(SERVICE_FROM_SLUG["product-engineering"], "Custom Software Development");
  assert.equal(SERVICE_FROM_SLUG["saas-development"], "SaaS Development");
  assert.equal(SERVICE_FROM_SLUG["ai-automation"], "AI & Workflow Automation");
  assert.equal(SERVICE_FROM_SLUG["website-development"], "Websites & E-commerce");
  assert.equal(SERVICE_FROM_SLUG["data-analytics"], "Data & Analytics");
  assert.equal(SERVICE_FROM_SLUG["social-media-management"], "Social Media Management");
  assert.ok(Object.values(SERVICE_FROM_SLUG).every((choice) => SERVICE_OPTIONS.includes(choice)));
});

test("each pricing card links to a preselected enquiry service", () => {
  assert.equal(PRICING_OPTIONS.length, 5);
  for (const option of PRICING_OPTIONS) {
    assert.ok(SERVICE_FROM_SLUG[option.serviceSlug]);
    assert.equal(pricingEnquiryHref(option.serviceSlug), `/contact?service=${option.serviceSlug}#contact-form`);
  }
});

test("delivery requires explicit server-side credentials and destination", () => {
  assert.equal(deliveryConfig({}), null);
  assert.equal(deliveryConfig({ RESEND_API_KEY: "key", CONTACT_FROM_EMAIL: "from@example.test" }), null);
  assert.deepEqual(deliveryConfig({ RESEND_API_KEY: "key", CONTACT_FROM_EMAIL: "from@example.test", CONTACT_TO_EMAIL: "to@example.test" }), {
    apiKey: "key", from: "from@example.test", to: "to@example.test",
  });
});

test("provider acceptance sends the configured destination and confirms an ID", async () => {
  let requests = 0;
  const id = await deliverContact(sample, config, async (url, options) => {
    requests++;
    assert.equal(url, "https://api.resend.com/emails");
    const payload = JSON.parse(options.body);
    assert.deepEqual(payload.to, [config.to]);
    assert.equal(payload.from, config.from);
    assert.equal(payload.reply_to, undefined);
    assert.match(payload.text, /production and inventory/);
    return new Response(JSON.stringify({ id: "accepted-test-id" }), { status: 200 });
  });
  assert.equal(id, "accepted-test-id");
  assert.equal(requests, 1);
});

test("provider rejection or missing acceptance ID never counts as success", async () => {
  await assert.rejects(deliverContact(sample, config, async () => new Response("{}", { status: 422 })));
  await assert.rejects(deliverContact(sample, config, async () => new Response("{}", { status: 200 })));
});
