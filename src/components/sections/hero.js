import { TokyoClock } from "@/components/hero-effects";
import HeroSmoke from "@/components/hero-smoke";
import { DrawnUnderline } from "@/components/scroll-effects";

function Labels({ className = "mb-7" }) {
  return (
    <div className={`relative flex flex-wrap justify-between gap-4 ${className}`}>
      <span className="meta text-dim-3">Independent web agency</span>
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
        Get a quote{" "}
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

function FromScratch({ className = "" }) {
  return (
    <p className={`mt-4 mb-0 text-sm text-dim-3 ${className}`}>
      Starting from scratch?{" "}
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
      <FromScratch />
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

// Fills the screen on phones and laptops. On tablets held upright (md and up,
// portrait) a full-height hero left a small headline in a tall empty screen,
// so there the headline grows with the width and the hero is only as tall as
// what's in it. On computers, the cursor leaves smoke behind the text.
export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-88px)] flex-col overflow-hidden bg-ink text-white md:portrait:min-h-0">
      <HeroSmoke />
      <div className="wrap relative flex flex-1 flex-col justify-between gap-12 pt-[clamp(24px,3vw,40px)] pb-[clamp(40px,5vw,72px)] md:portrait:gap-20">
        <Labels />
        <h1 className="m-0 text-[length:clamp(min(40px,9.9vw),7vw,136px)] leading-[0.92] md:portrait:text-[length:min(11.5vw,136px)] font-[220] tracking-[-0.045em]">
          <span className="block whitespace-nowrap">Every business</span>{" "}
          <span className="block whitespace-nowrap">needs a website.</span>{" "}
          <span className="block whitespace-nowrap">
            That&apos;s <DrawnUnderline short>all</DrawnUnderline> we do.
          </span>
        </h1>
        <Bottom />
      </div>
    </section>
  );
}
