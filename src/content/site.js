// All copy, prices and contact details for the home page live here.
// " " is a non-breaking space: it keeps the last two words of a line together.

import platform2 from "@/assets/img/platform2.jpg";
import rain from "@/assets/img/rain.jpg";

// Links start with "/" so they also work from the Insights pages.
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#studio" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/#contact" },
];

// logo is the file name in public/logos.
export const tools = [
  { name: "Next.js", logo: "nextdotjs" },
  { name: "WordPress", logo: "wordpress" },
  { name: "Vercel", logo: "vercel" },
  { name: "Figma", logo: "figma" },
  { name: "Google Analytics", logo: "googleanalytics" },
  { name: "Search Console", logo: "googlesearchconsole" },
];

// Next to the headline "Six steps, no surprises."
export const stepsNote =
  "No guessing. We follow the same process for every new website and redesign. For smaller jobs, we skip unneeded\u00a0steps.";

// How a project goes, under the line in "Six steps, no surprises." Every text
// is a promise: keep them the same as pricing and the FAQ.
export const steps = [
  {
    name: "Discovery",
    desc: "You tell us about your business and the problem you're trying to\u00a0solve.",
  },
  {
    name: "Quote",
    desc: "We send you a detailed quote. You pay 50% once you accept\u00a0it.",
  },
  {
    name: "Design",
    desc: "You send us your logo and photos, and answer a few questions. We write the text and design the\u00a0site.",
  },
  {
    name: "Build",
    desc: "We turn the design into a fast, secure website. You can check it before it goes\u00a0live.",
  },
  {
    name: "Launch",
    desc: "We put it live, and check that everything works. You pay the other 50% after\u00a0that.",
  },
  {
    name: "Aftercare",
    desc: "If something isn't right, we fix it for free, for at least 30\u00a0days.",
  },
];

// Pricing. One card per website we build, a last card for everything else
// (quoted), then monthly care in a band below. No discounts for now.
export const pricing = {
  projects: [
    {
      name: "One-page site",
      for: "You need a simple, professional site, and you need it soon.",
      time: "About 1–2 weeks",
      from: true,
      price: "¥100,000",
      features: [
        "One page, styled to your brand",
        "Text written for you",
        "Fast on phones and computers",
        "Contact form and SEO basics",
        "30 days of free fixes",
      ],
    },
    {
      name: "Company site",
      for: "You need a proper company site, with a page for everything you do.",
      time: "About 4–6 weeks",
      from: true,
      price: "¥300,000",
      featured: true,
      features: [
        "Up to 5 pages, styled to your brand",
        "Text written for you",
        "Fast on phones and computers",
        "Contact form, SEO and analytics set up",
        "30 days of free fixes",
      ],
    },
    {
      name: "Premium site",
      for: "You need a bigger site, where people can buy or book online.",
      time: "8 weeks or more",
      from: true,
      price: "¥1,000,000",
      features: [
        "As many pages as you need",
        "1 additional language",
        "Online store or booking system",
        "Everything in the Company site",
        "60 days of free fixes",
      ],
    },
  ],
  // Small, under the cards.
  revisions:
    "If you don't like the design, we revise it up to 3 times. We only start building once you approve\u00a0it.",
  // The last card in the row: everything that isn't a package. No price and
  // no checklist: one line in white, one in grey, then the button.
  other: {
    label: "Custom quote",
    title: "Need something else?",
    note: "Tell us what you need, and we'll send you a fixed\u00a0price.",
    cta: "Get a quote",
  },
  // Shown in a band under the cards. Maintenance only: anything new is quoted.
  care: {
    name: "Monthly care",
    for: "Your site is live, and you want someone looking after\u00a0it.",
    time: "Cancel anytime",
    monthly: true,
    from: true,
    price: "¥45,000",
    features: [
      "Up to 4 hours of maintenance a month",
      "Monthly site check: speed, errors, security",
      "Updates checked and installed",
      "Fixes when something breaks",
    ],
    // Shown under the features, so nobody reads the hours as "anything goes".
    extra: "New pages and features are quoted separately.",
  },
  notIncluded: [
    "Your domain name, paid once a year",
    "Paid plugins, fonts or stock photos, if you choose any",
    "Photography",
  ],
  noPromise:
    "We can't promise more sales, more visitors or a spot on Google. Anyone who does is guessing.",
};

// Ways to pay a Stripe invoice, shown under the line about the quote. Logos
// are 38×24 badges in public/logos/payments, from Shopify's payment_icons
// (MIT licence).
export const paymentMethods = [
  { name: "Visa", logo: "visa" },
  { name: "Mastercard", logo: "mastercard" },
  { name: "American Express", logo: "americanexpress" },
  { name: "JCB", logo: "jcb" },
  { name: "Apple Pay", logo: "applepay" },
  { name: "Google Pay", logo: "googlepay" },
];

export const stats = [
  { value: "1–2 weeks", label: "for a one-page site" },
  { value: "4–6 weeks", label: "for a company site" },
  { value: "30 days", label: "of free fixes after launch" },
];

export const services = [
  {
    quote: "“We don't have a website yet.”",
    name: "New websites",
    desc: "We design and build your site, from a single page to a full company\u00a0site.",
  },
  {
    quote: "“Our website looks like it's from 2015.”",
    name: "Redesigns",
    desc: "We bring it up to date: a modern design, faster pages and better\u00a0security.",
  },
  {
    quote: "“Our web person disappeared.”",
    name: "Handovers",
    desc: "We take it over, fix what's broken and look after it from\u00a0here.",
  },
  {
    quote: "“We just need a few changes, not a whole new site.”",
    name: "Fixes & updates",
    desc: "We fix what's broken and make the changes you need, without a whole new\u00a0site.",
  },
  {
    quote: "“We don't want to worry about our website.”",
    name: "Monthly care",
    desc: "For a fixed monthly fee, we keep your site updated, secure and\u00a0working.",
  },
];

export const faqs = [
  {
    q: "Do I need to know anything\u00a0technical?",
    a: "No. You tell us what you want in a message, and we do the rest.",
  },
  {
    q: "Do you only work with businesses in\u00a0Japan?",
    a: "No. We do everything by message and phone, so it doesn't matter where you\u00a0are.",
  },
  {
    q: "What do you need from us?",
    a: "Your logo and photos, if you have them, and answers to a few questions. We write the text. For smaller jobs, we usually just need access to your\u00a0site.",
  },
  {
    q: "Someone else built our website. Can\u00a0you\u00a0take it over?",
    a: "Yes, whether it's on WordPress, Shopify or something else. First we get access sorted and make a backup, then we take it from\u00a0there.",
  },
  {
    q: "What does monthly care cover?",
    a: "Site checks, updates and fixes when something breaks, up to 4 hours a month. New pages and features are quoted\u00a0separately.",
  },
  {
    q: "Can you create an online store?",
    a: "Yes. We build your store on Shopify, with payments and shipping set\u00a0up.",
  },
  {
    q: "What happens if we stop working with\u00a0you?",
    a: "You keep everything: the site, the domain and all your content. If you move to another agency, we'll move the site wherever you need and help with the\u00a0handover.",
  },
];

export const hangingPhotos = [
  { src: platform2, alt: "A train platform late at night" },
  { src: rain, alt: "A rainy evening street with umbrellas" },
];

// Each language is written in that language. `lang` is its code, so screen
// readers pronounce the name correctly.
export const team = [
  {
    name: "Bruno Silva",
    role: "Founder · Lead engineer · ",
    langs: [
      { name: "English", lang: "en" },
      { name: "Português", lang: "pt" },
      { name: "Español", lang: "es" },
    ],
  },
  {
    name: "Nomin Erdene",
    role: "Co-founder · Engineer · ",
    langs: [
      { name: "日本語", lang: "ja" },
      { name: "English", lang: "en" },
    ],
  },
];

export const contact = {
  email: "contact@viciagency.jp",
  phone: "+81 90 7910 0051",
  whatsapp: "https://wa.me/819079100051",
  linkedin: "https://www.linkedin.com/company/vici-agency/",
  booking: "Now booking new projects",
  domain: "viciagency.jp",
};
