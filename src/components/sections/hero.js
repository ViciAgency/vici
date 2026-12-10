import { RevealReady, TokyoClock } from "@/components/hero-effects";
import {
  BusinessList,
  Noren,
  Storefront,
  StoreCheckForm,
  TicketMachine,
} from "@/components/hero-parts";
import { contact, pricing } from "@/content/site";

// TEMPORARY: five hero concepts around the headline "We work exclusively with
// restaurants and food businesses.", shown one after another to compare. No
// photos. Keep one, then delete the rest (and the unused parts of
// hero-parts.js).

function Line({ index, className = "", children }) {
  return (
    <span className="ln">
      <span className={className} style={{ transitionDelay: `${0.12 + index * 0.14}s` }}>
        {children}
      </span>
    </span>
  );
}

function Headline({ className }) {
  return (
    <h1 className={`m-0 font-semibold ${className}`}>
      <Line index={0} className="text-balance">
        We work exclusively with restaurants and food&nbsp;businesses.
      </Line>
    </h1>
  );
}

function Labels() {
  return (
    <div className="mb-7 flex flex-wrap justify-between gap-4">
      <span className="meta text-dim-3">Independent Shopify agency</span>
      <TokyoClock />
    </div>
  );
}

function Paragraph({ className = "max-w-[460px]" }) {
  return (
    <p className={`m-0 text-[19px] leading-[1.45] text-soft ${className}`}>
      <span className="font-medium text-white">
        An ecommerce site that doesn&apos;t sell is just an expensive menu.
      </span>{" "}
      We build and manage Shopify stores for restaurants and food&nbsp;businesses.
    </p>
  );
}

function NotOnShopify() {
  return (
    <p className="mt-4 mb-0 text-sm text-dim-3">
      Not on Shopify yet?{" "}
      <a href="#contact" className="link-underline border-b border-dim-1 text-soft">
        Tell us about your business
      </a>
      .
    </p>
  );
}

function Actions() {
  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        <a
          href="#contact"
          className="btn-primary inline-flex min-h-14 items-center gap-3 rounded-full px-[26px] font-medium"
        >
          Get a free audit{" "}
          <span className="arr" aria-hidden="true">
            →
          </span>
        </a>
        <a
          href="#pricing"
          className="btn-outline inline-flex min-h-14 items-center rounded-full px-[26px] font-medium"
        >
          See prices
        </a>
      </div>
      <NotOnShopify />
    </div>
  );
}

// 1 · Storefront: show what they get, an example store taking an order.
function StorefrontHero() {
  return (
    <section className="relative bg-ink text-white">
      <RevealReady />
      <div className="wrap pt-[clamp(32px,4vw,64px)] pb-[clamp(56px,6vw,96px)]">
        <Labels />
        <div className="grid items-center gap-[clamp(56px,6vw,96px)] lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-10">
            <Headline className="max-w-[880px] text-[length:clamp(44px,5.4vw,96px)] leading-[0.92] tracking-[-0.06em]" />
            <Paragraph />
            <Actions />
          </div>
          <div className="lg:pr-[clamp(0px,5vw,96px)]">
            <Storefront />
          </div>
        </div>
      </div>
    </section>
  );
}

// 2 · Ticket machine: the services are the buttons of a 食券機. Pressing one
// prints a ticket that links on.
const TICKETS = [
  { name: pricing.entry.name, price: "¥0", href: "#contact", cta: pricing.entry.cta, start: true },
  ...pricing.projects.map((p) => ({
    name: p.name,
    price: p.from ? `from ${p.price}` : p.price,
    href: "#pricing",
    cta: "See what's included",
  })),
  ...pricing.monthly.map((p) => ({
    name: p.name,
    price: `${p.price} / month`,
    href: "#pricing",
    cta: "See what's included",
  })),
];

function TicketHero() {
  return (
    <section className="relative bg-ink text-white">
      <RevealReady />
      <div className="wrap pt-[clamp(32px,4vw,64px)] pb-[clamp(56px,6vw,96px)]">
        <Labels />
        <div className="grid items-center gap-[clamp(48px,6vw,96px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)]">
          <div className="flex flex-col gap-10">
            <Headline className="text-[length:clamp(44px,5.2vw,92px)] leading-[0.92] tracking-[-0.06em]" />
            <div>
              <Paragraph />
              <NotOnShopify />
            </div>
          </div>
          <TicketMachine tickets={TICKETS} />
        </div>
      </div>
    </section>
  );
}

// 3 · Store check: centred, and the free store check is the hero itself.
function StoreCheckHero() {
  return (
    <section className="relative bg-ink text-white">
      <RevealReady />
      <div className="wrap flex flex-col items-center pt-[clamp(48px,7vw,120px)] pb-[clamp(64px,8vw,128px)] text-center">
        <span className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-line-2 px-3.5 py-2 text-sm text-soft">
          <span className="pulse-dot h-2 w-2 rounded-full bg-amber" />
          {contact.booking}
        </span>
        <Headline className="max-w-[1080px] text-[length:clamp(44px,6.4vw,112px)] leading-[0.92] tracking-[-0.06em]" />
        <Paragraph className="mx-auto mt-8 max-w-[540px]" />
        <div className="mt-11 w-full">
          <StoreCheckForm />
        </div>
        <NotOnShopify />
      </div>
    </section>
  );
}

// 4 · Index: the kinds of business we work with are the picture.
const KINDS = [
  "Ramen shops",
  "Izakayas",
  "Cafés",
  "Bakeries",
  "Yakitori bars",
  "Curry houses",
  "Coffee roasters",
  "Sushi bars",
  "Bento shops",
  "Sweets shops",
  "Wine bars",
  "Food makers",
];

function IndexHero() {
  return (
    <section className="relative bg-ink text-white">
      <RevealReady />
      <div className="wrap pt-[clamp(32px,4vw,64px)]">
        <Labels />
        <Headline className="mb-[clamp(28px,3.5vw,56px)] max-w-[640px] text-[length:clamp(26px,2.6vw,40px)] leading-[1.1] font-medium! tracking-[-0.035em]" />
        <BusinessList items={KINDS} />
        <div className="flex flex-wrap items-end justify-between gap-8 py-[clamp(48px,5vw,80px)]">
          <Paragraph />
          <Actions />
        </div>
      </div>
    </section>
  );
}

// 5 · Noren: a shop curtain with our name hangs across the top.
function NorenHero() {
  return (
    <section className="relative bg-ink text-white">
      <RevealReady />
      <div className="wrap">
        <Noren letters={["V", "I", "C", "I"]} />
        <div className="mt-[clamp(40px,5vw,80px)]">
          <Labels />
        </div>
        <Headline className="max-w-[1200px] text-[length:clamp(44px,5.6vw,100px)] leading-[0.92] tracking-[-0.06em]" />
        <div className="flex flex-wrap items-end justify-between gap-8 py-[clamp(40px,4.5vw,64px)]">
          <Paragraph />
          <Actions />
        </div>
      </div>
    </section>
  );
}

const OPTIONS = [
  ["Storefront", StorefrontHero],
  ["Ticket machine", TicketHero],
  ["Store check", StoreCheckHero],
  ["Index", IndexHero],
  ["Noren", NorenHero],
];

export default function Hero({ option = 1 }) {
  const [name, Design] = OPTIONS[option - 1];
  return (
    <div data-option={option}>
      <div className="wrap border-t border-line bg-ink pt-6 pb-4">
        <span className="meta border border-amber px-2 py-1 text-amber">
          Option {option} · {name}
        </span>
      </div>
      <Design />
    </div>
  );
}
