import { contact, faqs, launchOfferEnds, pricing, services, team } from "@/content/site";

// /llms.txt: a plain-text summary of the site for AI tools (see llmstxt.org).
// Built from src/content/site.js, like the JSON-LD, so it says the same as the
// page. It uses no request data, so it's made once at build time.

const url = "https://www.viciagency.jp/";
const plain = (text) => text.replaceAll("\u00a0", " ");
// Language names in English ("ja" → "Japanese"), not in their own language as on the page.
const languageName = new Intl.DisplayNames(["en"], { type: "language" });

function card(item, price) {
  const lines = [`### ${plain(item.name)}: ${price}`, "", plain(item.for ?? item.desc)];
  if (item.time) lines.push(`Time: ${item.time}.`);
  if (item.features) lines.push("", ...item.features.map((f) => `- ${plain(f)}`));
  return lines.join("\n");
}

const text = [
  "# Vici",
  "",
  "> We build agent-optimized Shopify stores for food businesses in Tokyo.",
  "",
  `Vici is an independent Shopify agency in Tokyo. We build and look after Shopify stores for food businesses only, and we set them up so AI tools like ChatGPT and Gemini can read the products (generative engine optimization, or GEO). Website: ${url}`,
  "",
  "## Services",
  "",
  ...services.map((s) => `- ${plain(s.name)}: ${plain(s.desc)}`),
  "",
  "## Pricing",
  "",
  `Launch prices: 25% off until ${launchOfferEnds}. All prices exclude tax.`,
  "",
  card(pricing.entry, "free"),
  "",
  plain(pricing.entry.noStore),
  "",
  ...pricing.projects.map((p) => card(p, `${p.from ? "from " : ""}${p.price}`) + "\n"),
  card(pricing.care, `${pricing.care.price} a month`),
  "",
  "Not included:",
  "",
  ...pricing.notIncluded.map((n) => `- ${plain(n)}`),
  "",
  plain(pricing.noPromise),
  "",
  "## Questions",
  "",
  ...faqs.flatMap((f) => [`### ${plain(f.q)}`, "", plain(f.a), ""]),
  "## Team",
  "",
  ...team.map((p) => `- ${p.name}, ${plain(p.role).replace(/[\s·]+$/, "")}. Speaks ${p.langs.map((l) => languageName.of(l.lang)).join(", ")}.`),
  "",
  "## Contact",
  "",
  `- Email: ${contact.email}`,
  `- Phone: ${contact.phone}`,
  `- WhatsApp: ${contact.whatsapp}`,
  `- LinkedIn: ${contact.linkedin}`,
  `- Contact form: ${url}#contact`,
  "",
].join("\n");

export function GET() {
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
