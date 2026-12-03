// All copy, prices and contact details for the home page live here.
// " " is a non-breaking space: it keeps the last two words of a line together.

import alley from "@/assets/img/alley.jpg";
import gyu from "@/assets/img/gyu.jpg";
import shinjuku from "@/assets/img/shinjuku.jpg";
import snow from "@/assets/img/snow.jpg";
import lounge2 from "@/assets/img/lounge2.jpg";
import platform2 from "@/assets/img/platform2.jpg";
import rain from "@/assets/img/rain.jpg";

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

export const tools = [
  "WordPress",
  "Next.js",
  "Shopify",
  "Headless",
  "microCMS",
  "Xserver",
  "Klaviyo",
  "Salesforce Marketing Cloud",
  "Core Web Vitals",
];

// Tokyo strip: width/height are the frame size in px; pos is object-position.
export const tokyoPhotos = [
  { src: alley, alt: "Side street · Shibuya", caption: "Side street · Shibuya", w: 332, h: 460, pos: "50% 50%" },
  { src: gyu, alt: "After work", caption: "After work", w: 312, h: 400, pos: "50% 60%" },
  { src: shinjuku, alt: "Night · Shinjuku", caption: "Night · Shinjuku", w: 396, h: 460, pos: "50% 40%" },
  { src: snow, alt: "Snowy night", caption: "Snowy night", w: 330, h: 440, pos: "50% 50%" },
  { src: lounge2, alt: "The studio corner", caption: "The studio corner", w: 366, h: 420, pos: "50% 50%" },
];

export const plans = [
  {
    name: "One-page site",
    time: "Live in ~2 weeks",
    blurb: "Everything your customers need to know, on one scrolling page.",
    price: "¥120,000",
    was: "¥160,000",
    features: ["Up to 6 sections", "Contact form or booking link", "Google Business setup", "30 days of free fixes"],
  },
  {
    name: "Business website",
    time: "About 3–4 weeks",
    blurb: "Your services, your story and a way to get in touch, across a few pages.",
    price: "¥285,000",
    was: "¥380,000",
    featured: true,
    features: ["Around 5 pages, designed from scratch", "Dedicated pages, more flexibility", "SEO basics", "30 days of free fixes"],
  },
  {
    name: "Online store",
    time: "Built on Shopify",
    blurb: "Designed to sell. No coding, no complexity.",
    price: "¥337,500",
    was: "¥450,000",
    features: ["Products & payments set up", "Shipping & apps configured", "Tested on every phone", "30 days of free fixes"],
  },
  {
    name: "Signature build",
    time: "Custom · Headless",
    blurb: "For advanced visuals, custom features, headless builds, or all of the above.",
    price: "¥675,000",
    was: "¥900,000",
    features: ["Built around your exact brief", "Advanced visuals", "Custom or headless builds", "30 days of free fixes"],
  },
];

export const extras = [
  { name: "Mini audit", desc: "A quick look, with the five things we'd fix first.", price: "Free" },
  {
    name: "Full audit",
    desc: "Speed, security, SEO, accessibility and UX. Comes off your project if you hire us.",
    price: "¥60,000",
    was: "¥80,000",
  },
  {
    name: "Care",
    desc: "Updates, backups and security, with an hour of fixes every month.",
    price: "¥11,250/mo",
    was: "¥15,000",
  },
  {
    name: "Fixes & small jobs",
    desc: "A new page, a bug fix or an urgent update. Pay only when you need it.",
    price: "from ¥22,500",
    was: "¥30,000",
  },
];

export const launchOfferEnds = "10 January 2027";

export const stats = [
  { value: "~2 weeks", label: "to launch a one-page site" },
  { value: "¥0", label: "for your first audit" },
  { value: "30 days", label: "of free fixes after launch" },
];

export const services = [
  {
    quote: "“We don't have a website yet.”",
    name: "Design + Development",
    desc: "We design and build your site from scratch, ready to launch.",
  },
  {
    quote: "“Our site looks dated.”",
    name: "Design",
    desc: "A fresh look and a clearer layout, designed around your customers.",
  },
  {
    quote: "“It's slow, and we're not sure why.”",
    name: "Audits",
    desc: "A clear look at what's slowing your site down or holding it back: speed, security, SEO, accessibility and code.",
  },
  {
    quote: "“Nobody has time to look after it.”",
    name: "Care & support",
    desc: "Websites need looking after, like anything else.",
  },
  {
    quote: "“We want customers to come back.”",
    name: "Email & automation",
    desc: "Signup forms, welcome emails and automated campaigns that bring customers back.",
  },
];

// "How it works": an example 4-week calendar for a business website.
// The calendar fills over `totalDays`; each step starts on `startDay`.
export const process = {
  totalDays: 26,
  calendarDays: 28,
  steps: [
    { name: "Plan", desc: "A free audit, a quick chat, and a simple map of your site.", time: "2–3 days", startDay: 0, swatch: "#5A5A5A", fill: "#3A3A3A" },
    { name: "Design", desc: "Type, colour and photos that feel like you.", time: "About 1 week", startDay: 3, swatch: "#9A9A9A", fill: "#7A7A7A" },
    { name: "Build", desc: "Real content, real code, fast on every phone.", time: "1–2 weeks", startDay: 10, swatch: "#DADADA", fill: "#CFCFCF" },
    { name: "Launch", desc: "Checked, tested and live. Then we stay on to look after it.", time: "1–2 days", startDay: 24, swatch: "#FFFFFF", fill: "#FFFFFF" },
  ],
};

export const hangingPhotos = [
  { src: platform2, alt: "A train platform late at night" },
  { src: rain, alt: "A rainy evening street with umbrellas" },
];

export const team = [
  { name: "Bruno Silva", role: "Founder · Lead developer · ", langs: "EN · PT · ES" },
  { name: "Nomin Erdene", role: "Co-founder · Developer · ", langs: "日本語 · EN" },
];

// Colours tried and dropped while designing this site, then the final pair.
export const rejectedColours = [
  { name: "Orange", hex: "#FF4D00" },
  { name: "Yellow", hex: "#FFD84A" },
  { name: "Lime", hex: "#CCFF00" },
  { name: "Blue", hex: "#5B7BFF" },
  { name: "Red", hex: "#FF0054" },
  { name: "Cream", hex: "#FEFAE0" },
  { name: "White sections", hex: "#FFFFFF" },
];

export const contact = {
  email: "contact@viciagency.jp",
  phone: "+81 90 7910 0051",
  whatsapp: "https://wa.me/819079100051",
  line: "[LINE ID]",
  booking: "Now booking projects for January 2027",
  domain: "viciagency.jp",
};
