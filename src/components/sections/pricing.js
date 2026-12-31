import Image from "next/image";
import Receipt from "@/components/receipt";
import { paymentMethods, pricing } from "@/content/site";

const pad = (i) => String(i + 1).padStart(2, "0");

// Round, like every other button on the site.
const button =
  "flex min-h-13 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-medium";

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

function Price({ price, suffix, muted }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2.5">
      <span className="text-[40px] leading-none font-semibold tracking-[-0.04em]">{price}</span>
      {suffix && <span className={`text-[15px] ${muted}`}>{suffix}</span>}
    </div>
  );
}

// A checklist line. `mark` replaces the ✓. It sits in a fixed-width slot, so
// the text lines up whichever mark a line has.
function Check({ children, amber, mark = "✓", className = "" }) {
  return (
    <li className={`flex gap-2.5 py-[7px] text-[15px] leading-[1.4] text-soft ${className}`}>
      <span className={`w-[1em] shrink-0 text-center ${amber ? "text-amber" : "text-white"}`}>
        {mark}
      </span>
      {children}
    </li>
  );
}

// A project. The featured one is a flat, lighter panel with no border: a 1px
// amber line looked grey on some sides at 150% screen scaling. Its padding is
// 1px more, to make up for the border the other cards have, so everything
// lines up across the row.
function ProjectCard({ p, i }) {
  const f = p.featured;
  const muted = f ? "text-dim-4" : "text-dim-3";
  return (
    <div
      className={`flex flex-col gap-6 ${f ? "relative bg-ink-4 px-[29px] py-[33px]" : "border border-line bg-ink-2 px-7 py-8"}`}
    >
      {f && (
        <span className="meta absolute -top-[11px] left-[29px] bg-amber px-[9px] py-1 text-ink">
          Recommended
        </span>
      )}
      <div className="flex items-baseline justify-between gap-4">
        <span className={`meta ${f ? "text-amber" : "text-dim-3"}`}>{pad(i)}</span>
        <span className={`meta ${muted}`}>{p.time}</span>
      </div>
      <div>
        <div className="text-2xl font-semibold tracking-[-0.03em]">{p.name}</div>
        <p className={`mt-2 mb-0 text-[15px] leading-normal ${muted}`}>{p.for}</p>
      </div>
      <div>
        <div className={`meta mb-1.5 ${muted}`}>{p.from ? "From" : "Fixed price"}</div>
        <Price price={p.price} suffix={p.monthly && "/mo"} muted={muted} />
      </div>
      <a href="#contact" className={`${button} ${f ? "btn-primary" : "btn-outline"}`}>
        Get a quote{" "}
        <span className="arr" aria-hidden="true">
          →
        </span>
      </a>
      <ul className={`m-0 list-none border-t p-0 pt-[18px] ${f ? "border-line-2" : "border-line"}`}>
        {p.features.map((x) => (
          <Check key={x} amber={f}>
            {x}
          </Check>
        ))}
      </ul>
    </div>
  );
}

// The last card: anything that isn't a package. On purpose it doesn't look
// like the others: no fill, a dashed border, and in place of a price and a
// checklist one large white line and one grey (like "Small on purpose"),
// with the button at the bottom.
function OtherCard({ other, i }) {
  return (
    <div className="flex flex-col gap-6 border border-dashed border-line-3 px-7 py-8">
      <div className="flex items-baseline justify-between gap-4">
        <span className="meta text-dim-3">{pad(i)}</span>
        <span className="meta text-dim-3">{other.label}</span>
      </div>
      <p className="m-0 text-[length:clamp(26px,2.3vw,34px)] leading-[1.1] font-medium tracking-[-0.035em]">
        <span className="block">{other.title}</span>
        <span className="mt-3 block text-dim-2">{other.note}</span>
      </p>
      <a href="#contact" className={`${button} btn-outline mt-auto`}>
        {other.cta}{" "}
        <span className="arr" aria-hidden="true">
          →
        </span>
      </a>
    </div>
  );
}

// Monthly care, as a wide band under the cards: what it is and the price on
// the left and right, the checklist in two columns underneath.
function CareBand({ care }) {
  return (
    <div className="mb-20 flex flex-col gap-8 border border-line bg-ink-2 px-7 py-8">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-[620px]">
          <div className="text-2xl font-semibold tracking-[-0.03em]">{care.name}</div>
          <p className="mt-2 mb-0 text-[15px] leading-normal text-dim-3">{care.for}</p>
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <div className="meta mb-1.5 text-dim-3">{care.from ? "From" : "Fixed price"}</div>
            <Price price={care.price} suffix="/mo" muted="text-dim-3" />
          </div>
          <a href="#contact" className={`${button} btn-outline w-full sm:w-auto`}>
            Get a quote{" "}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
      <div className="border-t border-line pt-[18px]">
        <ul className="m-0 grid list-none gap-x-10 p-0 md:grid-cols-2">
          {care.features.map((x) => (
            <Check key={x}>{x}</Check>
          ))}
        </ul>
        <p className="m-0 mt-3 text-[15px] leading-normal text-dim-3">{care.extra}</p>
      </div>
    </div>
  );
}

export default function Pricing() {
  const { projects, revisions, other, care, notIncluded, noPromise } = pricing;
  return (
    <section id="pricing" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="meta mb-5 text-dim-3">Pricing</div>
            <h2 className="h2">Simple, fixed&nbsp;prices.</h2>
          </div>
          <p className="m-0 max-w-[400px] text-base leading-normal text-soft">
            Tell us what you need and we&apos;ll send one fixed quote.{" "}
            <span className="sm:block">It won&apos;t change once we&nbsp;start.</span>
          </p>
        </div>

        {/* What we build, then monthly care in a band below */}
        <PartHead title="New websites" note="Prices exclude tax" />
        <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
          <OtherCard other={other} i={projects.length} />
        </div>
        <p className="mt-6 mb-20 text-sm leading-relaxed text-dim-3">{revisions}</p>

        <PartHead title="After launch" note={care.time} />
        <CareBand care={care} />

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
          All prices exclude tax. If you ask for something new during a project, we quote it
          separately before doing&nbsp;it.
        </p>
      </div>
    </section>
  );
}
