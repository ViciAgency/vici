import { contact, faqs, pricing, services, steps, stepsNote, team } from "@/content/site";
import { getPosts } from "@/sanity/data";
import { formatDate } from "@/sanity/format";

// /llms.txt: a plain-text summary of the site for AI tools (see llmstxt.org).
// Built from src/content/site.js, like the JSON-LD, so it says the same as the
// page. The articles come from Sanity, so like the sitemap, it's made again
// whenever one is published.

const url = "https://www.viciagency.jp/";
const plain = (text) => text.replaceAll("\u00a0", " ");
// Language names in English ("ja" → "Japanese"), not in their own language as on the page.
const languageName = new Intl.DisplayNames(["en"], { type: "language" });

function card(item, price) {
  const lines = [`### ${plain(item.name)}: ${price}`, "", plain(item.for ?? item.desc)];
  // On the care plan, "time" is the term ("Cancel anytime"), not how long it takes.
  if (item.time) lines.push(item.monthly ? `${item.time}.` : `Time: ${item.time}.`);
  if (item.features) lines.push("", ...item.features.map((f) => `- ${plain(f)}`));
  return lines.join("\n");
}

// Each article on one line: its link, date and summary.
function articles(posts) {
  if (posts.length === 0) return [];
  const line = (p) =>
    `- [${p.title}](${url}insights/${p.slug}): ${formatDate(p.publishedAt)}. ${p.excerpt.replace(/\s+/g, " ")}`;
  return ["## Insights", "", "Our articles, newest first.", "", ...posts.map(line), ""];
}

const about = [
  "# Vici",
  "",
  "> Independent web agency in Tokyo. New websites, redesigns and monthly care, at a fixed price.",
  "",
  `Vici is an independent web agency in Tokyo. We design and build websites for businesses of any size, on WordPress or Next.js, build online stores on Shopify, and look after sites with a monthly care plan. Website: ${url}`,
  "",
  "## Services",
  "",
  ...services.map((s) => `- ${plain(s.name)}: ${plain(s.desc)}`),
  "",
  "## How a project goes",
  "",
  plain(stepsNote),
  "",
  ...steps.map((s, i) => `${i + 1}. ${s.name}: ${plain(s.desc)}`),
  "",
  "## Pricing",
  "",
  "All prices exclude tax.",
  "",
  plain(pricing.revisions),
  "",
  ...pricing.projects.map((p) => card(p, `${p.from ? "from " : ""}${p.price}`) + "\n"),
  `### ${pricing.other.title} Custom quote`,
  "",
  plain(pricing.other.note),
  "",
  card(pricing.care, `${pricing.care.from ? "from " : ""}${pricing.care.price} a month`),
  "",
  plain(pricing.care.extra),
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
  ...team.map(
    (p) =>
      `- ${p.name}, ${plain(p.role).replace(/[\s·]+$/, "")}. Speaks ${p.langs.map((l) => languageName.of(l.lang)).join(", ")}.`,
  ),
  "",
];

const contactDetails = [
  "## Contact",
  "",
  `- Email: ${contact.email}`,
  `- Phone: ${contact.phone}`,
  `- WhatsApp: ${contact.whatsapp}`,
  `- LinkedIn: ${contact.linkedin}`,
  `- Contact form: ${url}#contact`,
  "",
];

export async function GET() {
  const text = [...about, ...articles(await getPosts()), ...contactDetails].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
