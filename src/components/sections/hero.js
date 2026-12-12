import { TokyoClock } from "@/components/hero-effects";
import { DrawnUnderline } from "@/components/scroll-effects";

function Labels({ className = "mb-7" }) {
  return (
    <div className={`relative flex flex-wrap justify-between gap-4 ${className}`}>
      <span className="meta text-dim-3">Independent Shopify agency</span>
      <TokyoClock />
    </div>
  );
}

// With a pulsing dot, like the booking line in the contact section.
function Booking() {
  return (
    <p className="m-0 flex items-center gap-3 text-[19px] leading-[1.45] text-white">
      <span aria-hidden="true" className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-amber" />
      Now booking new&nbsp;projects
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
      <Booking />
      <Actions />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-88px)] flex-col overflow-hidden bg-ink text-white">
      <div className="wrap relative flex flex-1 flex-col justify-between gap-12 pt-[clamp(24px,3vw,40px)] pb-[clamp(40px,5vw,72px)]">
        <Labels />
        <h1 className="m-0 text-[length:clamp(min(40px,10.2vw),7vw,136px)] leading-[0.92] font-[220] tracking-[-0.045em]">
          <span className="block">We build Shopify stores</span>{" "}
          <span className="block">
            for{" "}
            {/* Keeps the comma from wrapping onto a line of its own. */}
            <span className="whitespace-nowrap">
              <DrawnUnderline>food businesses</DrawnUnderline>,
            </span>
          </span>{" "}
          <span className="block">and nothing&nbsp;else.</span>
        </h1>
        <Bottom />
      </div>
    </section>
  );
}
