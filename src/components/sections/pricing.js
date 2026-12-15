import Image from "next/image";
import LitBorder from "@/components/lit-border";
import Receipt from "@/components/receipt";
import { highlightedFeatures, launchOfferEnds, paymentMethods, pricing } from "@/content/site";

const pad = (i) => String(i + 1).padStart(2, "0");

// Label row that opens each part of the section: "Projects ———— Fixed price".
function PartHead({ title, note }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span className="meta whitespace-nowrap text-white">{title}</span>
      <span className="h-px flex-1 bg-line" />
      {note && <span className="meta whitespace-nowrap text-dim-3">{note}</span>}
    </div>
  );
}

function Price({ price, was, suffix, muted }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2.5">
      <span className="text-[40px] leading-none font-semibold tracking-[-0.04em]">{price}</span>
      {suffix && <span className={`text-[15px] ${muted}`}>{suffix}</span>}
      {was && <s className={`text-[15px] ${muted}`}>{was}</s>}
    </div>
  );
}

// A checklist line. `mark` replaces the ✓. It sits in a fixed-width slot, so
// the text lines up whichever mark a line has.
function Check({ children, amber, mark = "✓", className = "" }) {
  return (
    <li className={`flex gap-2.5 py-[7px] text-[15px] leading-[1.4] text-soft ${className}`}>
      <span className={`w-[1em] shrink-0 text-center ${amber ? "text-amber" : "text-white"}`}>{mark}</span>
      {children}
    </li>
  );
}

// One feature in a card's checklist. Highlighted ones have a ✦ instead of the
// ✓, and the shimmer from "Our ✦AI-native workflow" (styles in globals.css).
function Feature({ x, amber }) {
  if (highlightedFeatures.includes(x)) {
    return (
      <Check
        mark={
          <span className="ai-spark" aria-hidden="true">
            ✦
          </span>
        }
        className="ai-highlight"
      >
        <span className="ai-shimmer">{x}</span>
      </Check>
    );
  }
  return <Check amber={amber}>{x}</Check>;
}

// A project, or the monthly care plan (`p.monthly`). The featured one sits in
// a LitBorder, so its border glows around the cursor.
function ProjectCard({ p, i }) {
  const f = p.featured;
  const muted = f ? "text-dim-4" : "text-dim-3";
  const card = (
    <div className={`flex flex-col gap-6 px-7 py-8 ${f ? "h-full bg-ink-3" : "border border-line bg-ink-2"}`}>
      <div className="flex items-baseline justify-between gap-4">
        <span className={`meta ${f ? "text-amber" : "text-dim-2"}`}>{pad(i)}</span>
        <span className={`meta ${muted}`}>{p.time}</span>
      </div>
      <div>
        <div className="text-2xl font-semibold tracking-[-0.03em]">{p.name}</div>
        <p className={`mt-2 mb-0 text-[15px] leading-normal ${muted}`}>{p.for}</p>
      </div>
      <div>
        <div className={`meta mb-1.5 ${muted}`}>{p.from ? "From" : "Fixed price"}</div>
        <Price price={p.price} suffix={p.monthly && "/mo"} was={p.was} muted={muted} />
      </div>
      <a
        href="#contact"
        className={`block px-[18px] py-3.5 text-center text-[15px] ${f ? "btn-primary font-semibold" : "btn-outline"}`}
      >
        Get a quote <span className="arr">→</span>
      </a>
      <ul className={`m-0 list-none border-t p-0 pt-[18px] ${f ? "border-line-2" : "border-line"}`}>
        {p.features.map((x) => (
          <Feature key={x} x={x} amber={f} />
        ))}
      </ul>
    </div>
  );
  if (!f) return card;
  return (
    <LitBorder className="relative">
      <span className="meta absolute -top-[11px] left-[29px] bg-amber px-[9px] py-1 text-ink">Recommended</span>
      {card}
    </LitBorder>
  );
}

export default function Pricing() {
  const { entry, projects, care, notIncluded, noPromise } = pricing;
  return (
    <section id="pricing" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="meta text-dim-3">Pricing</span>
              {/* Up here, before the crossed-out prices it explains. Phones
                  drop "Launch prices ·" so the pill stays on one line. */}
              <span className="meta inline-flex items-center gap-2 rounded-full border border-amber px-3 py-1.5 whitespace-nowrap text-amber">
                <span className="size-1.5 rounded-full bg-amber" aria-hidden="true" />
                <span>
                  <span className="hidden sm:inline">Launch prices · </span>25% off until {launchOfferEnds}
                </span>
              </span>
            </div>
            <h2 className="h2">Simple, fixed&nbsp;prices.</h2>
          </div>
          <p className="m-0 max-w-[400px] text-base leading-normal text-soft">
            Tell us what you need and we&apos;ll send one fixed quote.{" "}
            <span className="sm:block">It won&apos;t change once we&nbsp;start.</span>
          </p>
        </div>

        {/* Start here */}
        <PartHead title="Start here" note="No commitment" />
        <div className="mb-20 flex flex-wrap items-center justify-between gap-8 border border-line bg-ink-2 px-7 py-8">
          <div className="max-w-[620px]">
            <div className="text-2xl font-semibold tracking-[-0.03em]">{entry.name}</div>
            <p className="mt-2 mb-0 text-[15px] leading-normal text-dim-3">
              {entry.desc}
              <span className="block">{entry.noStore}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <span className="text-[40px] leading-none font-semibold tracking-[-0.04em]">¥0</span>
            <a
              href="#contact"
              className="btn-primary inline-flex min-h-14 items-center gap-3 rounded-full px-[26px] font-medium"
            >
              {entry.cta} <span className="arr">→</span>
            </a>
          </div>
        </div>

        {/* Projects, then monthly care as the last card */}
        <PartHead title="Projects and care" note="Fixed price" />
        <div className="mb-20 grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[...projects, care].map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>

        {/* Your quote: an example, printed as a receipt */}
        <PartHead title="Your quote" note="Example" />
        {/* On phones the left column dissolves ("contents"), so the receipt can
            come right after the intro and "What we don't promise" goes last. */}
        <div className="grid items-start gap-12 md:grid-cols-2">
          <div className="contents md:flex md:flex-col md:gap-14 md:pt-10">
            <div>
              <p className="m-0 max-w-[460px] text-[length:clamp(20px,1.8vw,26px)] leading-[1.3] tracking-[-0.02em] text-soft">
                You&apos;ll receive a detailed quote before the work starts. We charge 50% upfront
                and 50% <span className="whitespace-nowrap">after go-live.</span>
              </p>
              <ul
                aria-label="Payment methods"
                className="m-0 mt-7 flex list-none flex-wrap items-center gap-2 p-0"
              >
                {paymentMethods.map((m) => (
                  <li key={m.logo} className="flex">
                    <Image
                      src={`/logos/payments/${m.logo}.svg`}
                      alt={m.name}
                      width={38}
                      height={24}
                      unoptimized
                    />
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-last md:order-none">
              <PartHead title="What we don't promise" />
              <p className="m-0 max-w-[460px] text-[15px] leading-normal text-soft">{noPromise}</p>
            </div>
          </div>
          <Receipt project={projects.find((p) => p.featured)} notIncluded={notIncluded} />
        </div>

        <p className="mt-10 mb-0 text-sm leading-relaxed text-dim-3">
          All prices exclude tax. If you ask for something new during a project, we quote it separately before doing&nbsp;it.
        </p>
      </div>
    </section>
  );
}
