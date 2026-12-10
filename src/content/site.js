// All copy, prices and contact details for the home page live here.
// " " is a non-breaking space: it keeps the last two words of a line together.

import dragon from "@/assets/img/dragon.jpg";
import kushi from "@/assets/img/kushi.jpg";
import ramen from "@/assets/img/ramen.jpg";
import shimokita from "@/assets/img/shimokita.jpg";
import yakitori from "@/assets/img/yakitori.jpg";
import platform2 from "@/assets/img/platform2.jpg";
import rain from "@/assets/img/rain.jpg";

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

// logo is the file name in public/logos.
export const tools = [
  { name: "Shopify", logo: "shopify" },
  { name: "Instagram", logo: "instagram" },
  { name: "Google Maps", logo: "googlemaps" },
  { name: "LINE", logo: "line" },
];

// Tokyo strip: width/height are the frame size in px; pos is object-position.
export const tokyoPhotos = [
  { src: yakitori, alt: "A plate of yakitori skewers on a wooden table", caption: "Yakitori", w: 332, h: 460, pos: "50% 70%" },
  { src: shimokita, alt: "A neon bar sign on a street in Shimokitazawa at night", caption: "Night · Shimokitazawa", w: 312, h: 400, pos: "50% 55%" },
  { src: ramen, alt: "A bowl of miso ramen at a counter", caption: "Miso ramen", w: 396, h: 460, pos: "50% 55%" },
  { src: kushi, alt: "A wooden box of pork-wrapped vegetable skewers with handwritten labels", caption: "Yasai-maki skewers", w: 330, h: 440, pos: "50% 50%" },
  { src: dragon, alt: "A metal dragon hanging from an izakaya ceiling", caption: "Izakaya ceiling", w: 366, h: 420, pos: "50% 45%" },
];

// Pricing. Prices are placeholders carried over from the old packages (launch price + crossed-out "was").
export const pricing = {
  entry: {
    name: "Free store check",
    desc: "Send us your store link and we'll send back the five things we'd fix first. No store yet? We'll talk through what yours should sell.",
    cta: "Send us your store",
  },
  projects: [
    {
      name: "New Shopify store",
      for: "You don't sell online yet, or you're moving from another platform.",
      time: "About 3–4 weeks",
      from: true,
      price: "¥300,000",
      was: "¥400,000",
      featured: true,
      features: [
        "Theme set up and styled to your brand",
        "Up to 30 products added",
        "Payments and shipping set up",
        "Pickup and delivery options",
        "Google and Instagram connected",
        "30 days of free fixes",
      ],
    },
    {
      name: "Custom design store",
      for: "You want a design nobody else has, or features a theme can't do.",
      time: "6 weeks or more",
      from: true,
      price: "¥750,000",
      was: "¥1,000,000",
      features: [
        "Design made from scratch",
        "Custom sections and features",
        "Built around your brief",
        "Everything in New Shopify store",
        "30 days of free fixes",
      ],
    },
    {
      name: "Store audit",
      for: "Your store is live, but something isn't working and you want to know what.",
      time: "About 1 week",
      price: "¥60,000",
      was: "¥80,000",
      features: [
        "Speed and phone check",
        "Google and SEO basics",
        "Checkout and payments tested",
        "Accessibility check",
        "A written list of what to fix first",
        "Fee comes off your project if you hire us",
      ],
    },
  ],
  monthly: [
    {
      name: "Care",
      for: "Your store works and you want it to stay that way.",
      price: "¥15,000",
      was: "¥20,000",
      features: ["Theme and app updates checked", "Up to 1 hour of fixes a month", "Help when something breaks"],
    },
    {
      name: "Care + changes",
      for: "You change things often, like products, prices or seasonal items.",
      price: "¥45,000",
      was: "¥60,000",
      features: ["Everything in Care", "Up to 4 hours of changes a month", "New products and pages added for you"],
    },
  ],
  extras: [
    {
      name: "Small jobs",
      desc: "A new page, a fix, or cleaning up what the audit found. Quoted before we start.",
      price: "from ¥22,500",
      was: "¥30,000",
    },
  ],
  notIncluded: [
    "Your Shopify plan, paid to Shopify each month",
    "Paid apps or premium themes, if you choose any",
    "Product photography",
  ],
  noPromise:
    "We can't promise a number of sales or a spot on Google. We promise the work in your quote, at the price in your quote.",
};

export const launchOfferEnds = "10 January 2027";

export const stats = [
  { value: "Same day", label: "for small changes" },
  { value: "¥0", label: "for your first store check" },
  { value: "30 days", label: "of free fixes after any job" },
];

export const services = [
  {
    quote: "“We're not on Shopify yet.”",
    name: "New Shopify builds",
    desc: "We set up your store, add your products and get it ready to take orders.",
  },
  {
    quote: "“We get likes on Instagram, but no orders.”",
    name: "Instagram selling",
    desc: "We connect your store to Instagram, so people can tap a product in your post and buy it.",
  },
  {
    quote: "“We have a store, but it needs some work.”",
    name: "Fixes & updates",
    desc: "We fix what's broken and make the changes you need, usually the same day.",
  },
  {
    quote: "“It's live, but nobody's buying.”",
    name: "Audits",
    desc: "We go through your store and tell you what's stopping people from buying.",
  },
  {
    quote: "“Nobody has time to look after it.”",
    name: "Monthly care",
    desc: "We keep your store up to date and handle changes for you every month.",
  },
];

// "How it works": a same-day update told as a chat. `from` is "them" (the
// owner) or "us".
export const conversation = [
  { from: "them", time: "10:02", text: "Hi! Can you add our new winter dish? Photo attached, ¥1,400." },
  { from: "us", time: "10:05", text: "Sure. We'll send you a preview before lunch." },
  { from: "us", time: "12:10", text: "Here's the preview. Take a look when you have a minute." },
  { from: "them", time: "13:40", text: "Looks good! Can you call it Winter Curry instead?" },
  { from: "us", time: "13:52", text: "Done. It's live on your store now." },
];

export const faqs = [
  {
    q: "Do I need to know anything technical?",
    a: "No. You tell us what you want in a message, and we do the rest.",
  },
  {
    q: "Someone else built our store. Can you still work on it?",
    a: "Yes. Most of our work will be on stores we didn't build. We start with a free store check to see what's there.",
  },
  {
    q: "How fast are small changes?",
    a: "Usually the same day. Bigger changes take longer, and we tell you how long before we start.",
  },
  {
    q: "Can we talk in Japanese?",
    a: "From January 2027, yes. Until then we work in English.",
  },
  {
    q: "Who owns the store?",
    a: "You do. The Shopify account, the domain and everything on them are in your name.",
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
  line: "[LINE ID]",
  booking: "Now booking projects for January 2027",
  domain: "viciagency.jp",
};
