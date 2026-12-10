import Receipt from "@/components/receipt";
import { launchOfferEnds, pricing } from "@/content/site";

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
    <div className="flex items-baseline gap-2.5">
      <span className="text-[40px] leading-none font-semibold tracking-[-0.04em]">{price}</span>
      {suffix && <span className={`text-[15px] ${muted}`}>{suffix}</span>}
      {was && <s className={`text-[15px] ${muted}`}>{was}</s>}
    </div>
  );
}

function Check({ children, amber }) {
  return (
    <li className="flex gap-2.5 py-[7px] text-[15px] leading-[1.4] text-soft">
      <span className={amber ? "text-amber" : "text-white"}>✓</span>
      {children}
    </li>
  );
}

function ProjectCard({ p, i }) {
  const f = p.featured;
  const muted = f ? "text-dim-4" : "text-dim-3";
  return (
    <div
      className={`relative flex flex-col gap-6 border px-7 py-8 ${f ? "border-amber bg-ink-3" : "border-line bg-ink-2"}`}
    >
      {f && (
        <span className="meta absolute -top-3 left-7 bg-amber px-[9px] py-1 text-ink">Recommended</span>
      )}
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
        <Price price={p.price} was={p.was} muted={muted} />
      </div>
      <a
        href="#contact"
        className={`block px-[18px] py-3.5 text-center text-[15px] ${f ? "btn-primary font-semibold" : "btn-outline"}`}
      >
        Get a quote <span className="arr">→</span>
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

function MonthlyCard({ m }) {
  return (
    <div className="grid gap-6 border border-line bg-ink-2 px-7 py-8 sm:grid-cols-2">
      <div className="flex flex-col gap-5">
        <div>
          <div className="text-2xl font-semibold tracking-[-0.03em]">{m.name}</div>
          <p className="mt-2 mb-0 text-[15px] leading-normal text-dim-3">{m.for}</p>
        </div>
        <Price price={m.price} suffix="/mo" was={m.was} muted="text-dim-3" />
      </div>
      <ul className="m-0 list-none self-center p-0">
        {m.features.map((x) => (
          <Check key={x}>{x}</Check>
        ))}
      </ul>
    </div>
  );
}

export default function Pricing() {
  const { entry, projects, monthly, extras, notIncluded, noPromise } = pricing;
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

        {/* Start here */}
        <PartHead title="Start here" note="No commitment" />
        <div className="mb-20 flex flex-wrap items-center justify-between gap-8 border border-line bg-ink-2 px-7 py-8">
          <div className="max-w-[620px]">
            <div className="text-2xl font-semibold tracking-[-0.03em]">{entry.name}</div>
            <p className="mt-2 mb-0 text-[15px] leading-normal text-dim-3">{entry.desc}</p>
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <span className="text-[40px] leading-none font-semibold tracking-[-0.04em]">Free</span>
            <a
              href="#contact"
              className="btn-primary inline-flex min-h-14 items-center gap-3 rounded-full px-[26px] font-medium"
            >
              {entry.cta} <span className="arr">→</span>
            </a>
          </div>
        </div>

        {/* Projects */}
        <PartHead title="Projects" note="Fixed price" />
        <div className="mb-20 grid items-stretch gap-4 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>

        {/* Monthly */}
        <PartHead title="Monthly" note="No minimum term" />
        <div className="mb-20 grid gap-4 xl:grid-cols-2">
          {monthly.map((m) => (
            <MonthlyCard key={m.name} m={m} />
          ))}
        </div>

        {/* Extras */}
        <PartHead title="Extras" />
        <div className="mb-20 border-b border-line">
          {extras.map((x) => (
            <div key={x.name} className="flex items-baseline justify-between gap-6 border-t border-line py-5">
              <span>
                <span className="text-base font-semibold">{x.name}</span>
                <span className="mt-1 block max-w-[560px] text-sm text-dim-3">{x.desc}</span>
              </span>
              <span className="text-base whitespace-nowrap">
                {x.price} {x.was && <s className="text-[13px] text-dim-2">{x.was}</s>}
              </span>
            </div>
          ))}
        </div>

        {/* Your quote: an example, printed as a receipt */}
        <PartHead title="Your quote" note="Example" />
        <div className="grid items-start gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-14 md:pt-10">
            <p className="m-0 max-w-[460px] text-[length:clamp(20px,1.8vw,26px)] leading-[1.3] tracking-[-0.02em] text-soft">
              Before any work starts, you get a quote like this one. The total includes tax, and
              it&apos;s the number you&apos;ll&nbsp;pay.
            </p>
            <div>
              <PartHead title="What we don't promise" />
              <p className="m-0 max-w-[460px] text-[15px] leading-normal text-soft">{noPromise}</p>
            </div>
          </div>
          <Receipt project={projects.find((p) => p.featured)} notIncluded={notIncluded} />
        </div>

        <p className="mt-10 mb-0 text-sm leading-relaxed text-dim-3">
          Launch prices: 25% off until{" "}
          <strong className="font-semibold text-amber">{launchOfferEnds}</strong>. All prices exclude
          tax. If you ask for something new during a project, we quote it separately before doing&nbsp;it.
        </p>
      </div>
    </section>
  );
}
