import { RevealReady, TokyoClock } from "@/components/hero-effects";
import { Steam, WeightHeadline } from "@/components/hero-anim";
import { FullStop, Heat, LitGrid, Rotator } from "@/components/hero-round5";
import { contact, launchOfferEnds } from "@/content/site";

// TEMPORARY: five hero concepts shown one after another to compare (round 5).
// 1–2 are kept from round 3; 3–5 are new and use the settled copy.
// Keep one, then delete the rest.

const HEADLINE = "We work exclusively with restaurants and food businesses.";
const LINES = ["We work exclusively", "with restaurants", "and food businesses."];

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
        {HEADLINE}
      </Line>
    </h1>
  );
}

function Labels({ className = "mb-7" }) {
  return (
    <div className={`relative flex flex-wrap justify-between gap-4 ${className}`}>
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

function Buttons({ className = "" }) {
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      <a
        href="#contact"
        className="btn-primary inline-flex min-h-14 items-center gap-3 rounded-full px-[26px] font-medium"
      >
        Get a free store check{" "}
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
  );
}

function NotOnShopify({ className = "" }) {
  return (
    <p className={`mt-4 mb-0 text-sm text-dim-3 ${className}`}>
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
      <Buttons />
      <NotOnShopify />
    </div>
  );
}

function Bottom() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-8">
      <Paragraph />
      <Actions />
    </div>
  );
}

const SCREEN = "relative flex min-h-[calc(100svh-88px)] flex-col overflow-hidden bg-ink text-white";
const INNER = "wrap relative flex flex-1 flex-col justify-between gap-12 pt-[clamp(24px,3vw,40px)] pb-[clamp(40px,5vw,72px)]";

// 1 · Steam (kept): a bowl drawn in one amber line, with steam rising out of
// it. The cursor pushes the steam around.
function SteamHero() {
  return (
    <section className={SCREEN}>
      <RevealReady />
      <Steam />
      <div className={INNER}>
        <Labels />
        <Headline className="max-w-[900px] text-[length:clamp(44px,6vw,112px)] leading-[0.9] tracking-[-0.06em]" />
        <div className="flex flex-col gap-8 lg:max-w-[55%]">
          <Paragraph />
          <Actions />
        </div>
      </div>
    </section>
  );
}

// 2 · Weight (kept): the letters get heavier and turn amber near the cursor.
function WeightHero() {
  return (
    <section className={SCREEN}>
      <div className={INNER}>
        <Labels />
        <WeightHeadline
          lines={LINES}
          text={HEADLINE}
          className="text-[length:clamp(44px,7.6vw,148px)] leading-[0.92] tracking-[-0.045em]"
        />
        <Bottom />
      </div>
    </section>
  );
}

// 3 · Heat: a WebGL glow rises from the bottom edge like heat off a grill.
// The cursor stirs it. The words sit in the dark half above.
function HeatHero() {
  return (
    <section className={SCREEN}>
      <RevealReady />
      <Heat />
      <div className="wrap relative flex flex-1 flex-col gap-[clamp(40px,5vw,72px)] pt-[clamp(24px,3vw,40px)] pb-[clamp(24px,3vw,40px)]">
        <Labels className="" />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Headline className="text-[length:clamp(44px,6.2vw,120px)] leading-[0.9] tracking-[-0.06em] lg:col-span-8" />
          <div className="flex flex-col gap-8 lg:col-span-4">
            <Paragraph />
            <Actions />
          </div>
        </div>
        {/* Room for the glow. */}
        <div className="mt-auto flex min-h-[clamp(140px,26svh,320px)] items-end justify-end">
          <span className="meta text-white/70 uppercase [@media(pointer:coarse)]:hidden">
            (Move to stir)
          </span>
        </div>
      </div>
    </section>
  );
}

// 4 · Full stop: the headline ends in an amber dot. Scrolling grows the dot
// until the screen is amber, with the "expensive menu" line on it. The
// paragraph is split between the two screens.
function FullStopHero() {
  return (
    <FullStop
      cover={
        <div className="wrap flex h-full flex-col justify-center gap-[clamp(32px,4vw,56px)] py-24">
          <p className="m-0 max-w-[1150px] text-[length:clamp(40px,6.2vw,120px)] leading-[0.9] font-semibold tracking-[-0.06em] text-balance">
            An ecommerce site that doesn&apos;t sell is just an expensive&nbsp;menu.
          </p>
          <div data-cta className="flex flex-wrap gap-2.5">
            <a
              href="#contact"
              className="btn-ink inline-flex min-h-14 items-center gap-3 rounded-full px-[26px] font-medium"
            >
              Get a free store check{" "}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </a>
            <a
              href="#pricing"
              className="btn-ink-outline inline-flex min-h-14 items-center rounded-full px-[26px] font-medium"
            >
              See prices
            </a>
          </div>
        </div>
      }
    >
      <RevealReady />
      <div className="wrap relative flex min-h-[calc(100svh-88px)] flex-col justify-between gap-12 pt-[clamp(24px,3vw,40px)] pb-[clamp(24px,3vw,40px)]">
        <Labels className="" />
        <h1 className="m-0 max-w-[1250px] text-[length:clamp(48px,8vw,160px)] leading-[0.88] font-semibold tracking-[-0.06em]">
          <Line index={0} className="text-balance">
            We work exclusively with restaurants and food{" "}
            <span className="whitespace-nowrap">
              businesses
              <span
                aria-hidden="true"
                data-dot
                className="ml-[0.03em] inline-block size-[0.15em] rounded-full bg-amber"
              />
            </span>
            <span className="sr-only">.</span>
          </Line>
        </h1>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="m-0 max-w-[420px] text-[19px] leading-[1.45] text-soft">
            We build and manage Shopify stores for restaurants and food&nbsp;businesses.
          </p>
          <Actions />
        </div>
        <div className="meta relative flex justify-center pb-14 text-dim-2 uppercase">
          (Scroll)
          <span className="scroll-line absolute bottom-0 left-1/2 h-10 w-px overflow-hidden bg-line-2" />
        </div>
      </div>
    </FullStop>
  );
}

// 5 · Grid: the hero as a hairline grid of facts, with one big amber cell to
// start the free store check. The hairlines light up amber around the cursor.
const PROMISES = [
  "Small changes, usually live the same day",
  "One fixed quote before we start",
  "Your store, in your name",
];

function Cell({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  return (
    <Tag className={`relative p-[clamp(20px,2.2vw,32px)] ${className}`} {...rest}>
      <div className="cell-in h-full" style={{ animationDelay: `${0.1 + delay}s` }}>
        {children}
      </div>
    </Tag>
  );
}

// Small crosses on the grid's outer corners.
function Corners() {
  return ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((p) => (
    <span key={p} aria-hidden="true" className={`grid-plus pointer-events-none absolute z-[1] size-[9px] ${p}`} />
  ));
}

function GridHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-88px)] flex-col bg-ink text-white">
      <RevealReady />
      <div className="wrap flex flex-1 flex-col pt-[clamp(8px,1vw,16px)] pb-[clamp(20px,3vw,48px)]">
        <LitGrid className="relative grid flex-1 gap-px p-px lg:grid-cols-12 lg:grid-rows-[1fr_1fr_auto]">
          <Corners />

          <Cell className="bg-ink max-lg:order-1 lg:col-span-8 lg:row-span-2">
            <div className="flex h-full flex-col justify-between gap-16">
              <span className="meta text-dim-3">Independent Shopify agency</span>
              <Headline className="text-[length:clamp(44px,6vw,116px)] leading-[0.9] tracking-[-0.06em]" />
            </div>
          </Cell>

          <Cell className="bg-ink max-lg:order-4 lg:col-span-4" delay={0.12}>
            <div className="flex h-full flex-col justify-between gap-10">
              <div className="flex items-center justify-between gap-4">
                <span className="pulse-dot h-2 w-2 rounded-full bg-amber" />
                <TokyoClock />
              </div>
              <p className="m-0 text-[length:clamp(22px,1.9vw,30px)] leading-[1.15] tracking-[-0.02em] text-balance">
                {contact.booking}
              </p>
            </div>
          </Cell>

          <Cell
            as="a"
            href="#pricing"
            className="group bg-ink transition-colors duration-300 hover:bg-ink-3 max-lg:order-5 lg:col-span-4"
            delay={0.2}
          >
            <div className="flex h-full flex-col justify-between gap-10">
              <div className="flex items-center justify-between gap-4">
                <span className="meta text-dim-3">Launch prices</span>
                <span className="arr text-dim-3 transition-colors group-hover:text-amber" aria-hidden="true">
                  →
                </span>
              </div>
              <div>
                <p className="m-0 text-[length:clamp(56px,5.6vw,104px)] leading-[0.85] font-semibold tracking-[-0.06em] text-amber">
                  25% off
                </p>
                <p className="mt-3 mb-0 text-soft">until {launchOfferEnds}</p>
              </div>
            </div>
          </Cell>

          <Cell className="bg-ink max-lg:order-2 lg:col-span-5" delay={0.28}>
            <div className="flex h-full flex-col justify-end">
              <Paragraph className="max-w-[480px]" />
              <NotOnShopify />
            </div>
          </Cell>

          <Cell className="bg-ink max-lg:order-6 lg:col-span-3" delay={0.36}>
            <Rotator items={PROMISES} />
          </Cell>

          <Cell
            as="a"
            href="#contact"
            className="group bg-amber text-ink transition-colors duration-300 hover:bg-white max-lg:order-3 lg:col-span-4"
            delay={0.44}
          >
            <div className="flex h-full flex-col justify-between gap-12">
              <p className="m-0 max-w-[300px] text-[15px] leading-[1.4] text-ink/70">
                Send us your store link and we&apos;ll send back the five things we&apos;d fix&nbsp;first.
              </p>
              <div className="flex items-end justify-between gap-6">
                <span className="text-[length:clamp(30px,2.6vw,44px)] leading-[0.95] font-semibold tracking-[-0.04em] text-balance">
                  Get a free store&nbsp;check
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:-rotate-45"
                >
                  →
                </span>
              </div>
            </div>
          </Cell>
        </LitGrid>
      </div>
    </section>
  );
}

const OPTIONS = [
  ["Steam", SteamHero],
  ["Weight", WeightHero],
  ["Heat", HeatHero],
  ["Full stop", FullStopHero],
  ["Grid", GridHero],
];

export default function Hero({ option = 1 }) {
  const [name, Design] = OPTIONS[option - 1];
  return (
    <div id={`hero-${option}`} data-option={option}>
      <div className="wrap border-t border-line bg-ink pt-6 pb-4">
        <span className="meta border border-amber px-2 py-1 text-amber">
          Option {option} · {name}
        </span>
      </div>
      <Design />
    </div>
  );
}
