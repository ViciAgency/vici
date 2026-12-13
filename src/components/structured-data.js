import { contact, faqs, pricing, services, team } from "@/content/site";

// JSON-LD for the home page: who we are, what we sell and the FAQ, in a form
// search engines and AI assistants can read without guessing. Everything comes
// from src/content/site.js, so it stays the same as what the page shows.

const url = "https://www.viciagency.jp/";
const id = (name) => `${url}#${name}`;

// The copy uses non-breaking spaces to keep words together on screen; machines
// don't need them.
const plain = (text) => text.replaceAll("\u00a0", " ");

// "¥300,000" → 300000
const yen = (price) => Number(price.replace(/[^\d]/g, ""));

function offer(item, priceSpecification) {
  return {
    "@type": "Offer",
    name: plain(item.name),
    description: plain(item.for ?? item.desc),
    priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "JPY", ...priceSpecification },
    seller: { "@id": id("business") },
  };
}

const offers = [
  offer(pricing.entry, { price: 0 }),
  ...pricing.projects.map((p) =>
    // "From" prices are the lowest a project costs.
    offer(p, p.from ? { minPrice: yen(p.price) } : { price: yen(p.price) }),
  ),
  offer(pricing.care, { price: yen(pricing.care.price), unitCode: "MON" }),
];

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": id("business"),
      name: "Vici",
      url,
      description: "We build agent-optimized Shopify stores for food businesses in Tokyo.",
      email: contact.email,
      telephone: contact.phone,
      // Our profiles elsewhere, so search engines know they belong to this business.
      sameAs: [contact.linkedin],
      address: { "@type": "PostalAddress", addressLocality: "Tokyo", addressCountry: "JP" },
      areaServed: { "@type": "City", name: "Tokyo" },
      knowsAbout: ["Shopify", "Generative engine optimization (GEO)", "AI search", "Instagram shopping"],
      founder: team.map((person) => ({
        "@type": "Person",
        name: person.name,
        knowsLanguage: person.langs.map((l) => l.lang),
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Shopify services",
        itemListElement: offers,
      },
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: plain(s.name), description: plain(s.desc) },
      })),
    },
    {
      "@type": "WebSite",
      "@id": id("website"),
      name: "Vici",
      url,
      inLanguage: "en",
      publisher: { "@id": id("business") },
    },
    {
      "@type": "FAQPage",
      "@id": id("faq"),
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: plain(f.q),
        acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
      })),
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text in the data can close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
