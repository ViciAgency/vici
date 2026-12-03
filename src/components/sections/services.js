import { DrawPath } from "@/components/scroll-effects";
import { services } from "@/content/site";

export default function Services() {
  return (
    <section id="services" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <h2 className="h2">What we&nbsp;do</h2>
            <p className="mt-6 mb-0 max-w-[340px] text-base leading-normal text-soft">
              Tell us where you are. We&apos;ll tell you where to&nbsp;start.
            </p>
            <p className="meta mt-8 mb-0 leading-[1.8] text-dim-2">
              Design · Development · Audits
              <br />
              Care &amp; support · Email &amp;&nbsp;automation
            </p>
          </div>

          <div>
            {services.map((s) => (
              <div
                key={s.name}
                className="grid items-baseline gap-3 border-t border-line-2 py-[26px] md:grid-cols-[minmax(0,1.3fr)_40px_minmax(0,1fr)] md:gap-5"
              >
                <span className="text-[length:clamp(22px,2.2vw,32px)] tracking-[-0.03em] text-dim-3">
                  {s.quote}
                </span>
                <span aria-hidden="true" className="hidden text-xl text-dim-1 md:inline">
                  →
                </span>
                <span>
                  <span className="block text-xl font-semibold tracking-[-0.02em]">{s.name}</span>
                  <span className="mt-1.5 block text-[15px] leading-normal text-dim-3">{s.desc}</span>
                </span>
              </div>
            ))}
            <div className="border-t border-line-2 pt-6 text-[15px] text-soft">
              <a href="#contact" className="link-muted">
                Not sure? Start with a &nbsp;
                <span className="relative ml-0.5 inline-block text-white">
                  free mini audit
                  <svg
                    viewBox="0 0 200 60"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute -top-[9px] -left-[7px] h-[calc(100%+18px)] w-[calc(100%+18px)] overflow-visible"
                  >
                    <DrawPath
                      d="M150 8 C 90 0, 20 6, 8 28 C 0 48, 60 58, 120 54 C 180 50, 200 34, 188 18 C 178 6, 140 4, 112 8"
                      fill="none"
                      stroke="#FF9505"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                <span className="arr text-white">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
