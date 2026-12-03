import { extras, launchOfferEnds, plans } from "@/content/site";

function PlanCard({ plan }) {
  const f = plan.featured;
  return (
    <div
      className={`relative flex flex-col gap-6 border px-7 py-8 ${f ? "border-amber bg-ink-3" : "border-line bg-ink-2"}`}
    >
      {f && (
        <span className="meta absolute -top-3 left-7 bg-amber px-[9px] py-1 text-ink">
          Recommended
        </span>
      )}
      <div>
        <div className="text-[22px] font-semibold tracking-[-0.03em]">{plan.name}</div>
        <div className={`meta mt-2 ${f ? "text-dim-4" : "text-dim-3"}`}>{plan.time}</div>
      </div>
      <p className={`m-0 min-h-[66px] text-[15px] leading-normal ${f ? "text-dim-4" : "text-dim-3"}`}>
        {plan.blurb}
      </p>
      <div>
        <div className={`meta ${f ? "text-dim-4" : "text-dim-3"}`}>From</div>
        <div className="mt-1.5 flex items-baseline gap-2.5">
          <span className="text-[40px] font-semibold tracking-[-0.04em]">{plan.price}</span>
          <s className={`text-[15px] ${f ? "text-dim-4" : "text-dim-3"}`}>{plan.was}</s>
        </div>
      </div>
      <a
        href="#contact"
        className={`block px-[18px] py-3.5 text-center text-[15px] ${f ? "btn-primary font-semibold" : "btn-outline"}`}
      >
        Get a quote <span className="arr">→</span>
      </a>
      <div className={`border-t pt-[18px] ${f ? "border-line-2" : "border-line"}`}>
        <ul className="m-0 list-none p-0">
          {plan.features.map((x) => (
            <li
              key={x}
              className={`flex gap-2.5 py-[7px] text-[15px] leading-[1.4] ${f ? "text-soft-2" : "text-soft"}`}
            >
              <span className={f ? "text-amber" : "text-white"}>✓</span>
              {x}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="meta mb-5 text-dim-3">Pricing</div>
            <h2 className="h2">Simple, fixed&nbsp;prices.</h2>
          </div>
          <p className="m-0 max-w-[400px] text-base leading-normal text-soft">
            Pick a starting point. We&apos;ll send one fixed quote after a free audit and a quick
            chat, so you know the full cost before anything&nbsp;starts.
          </p>
        </div>

        <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>

        <div className="mt-[72px] grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <div className="text-2xl font-semibold tracking-[-0.03em]">Audits, care &amp; fixes</div>
            <p className="mt-3 mb-0 text-[15px] leading-normal text-dim-3">
              For sites that already exist, ours or someone&nbsp;else&apos;s.
            </p>
          </div>
          <div className="border-b border-line">
            {extras.map((x) => (
              <div
                key={x.name}
                className="flex items-baseline justify-between gap-4 border-t border-line py-5"
              >
                <span>
                  <span className="text-base font-semibold">{x.name}</span>
                  <span className="mt-1 block text-sm text-dim-3">{x.desc}</span>
                </span>
                <span className="text-base whitespace-nowrap">
                  {x.price}{" "}
                  {x.was && <s className="text-[13px] text-dim-2">{x.was}</s>}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-7 mb-0 text-sm leading-relaxed text-dim-3">
          Launch prices: 25% off until{" "}
          <strong className="font-semibold text-amber">{launchOfferEnds}</strong>. Starting prices,
          tax excluded. You get one fixed quote after the audit, and pay half now, half at&nbsp;launch.
        </p>
      </div>
    </section>
  );
}
