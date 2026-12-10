import { DrawPath } from "@/components/scroll-effects";
import { stats } from "@/content/site";

export default function Manifesto() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap section-y-lg text-center">
        <div className="meta mb-10 text-dim-3">Why Vici</div>
        <div className="text-[length:clamp(64px,12.5vw,220px)] leading-[0.86] font-semibold tracking-[-0.07em]">
          Hours,
          <br />
          <span className="relative inline-block">
            not days.
            <svg
              viewBox="0 0 710 40"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute -bottom-[0.12em] -left-[2%] h-[0.22em] w-[104%] overflow-visible"
            >
              <DrawPath
                d="M6 26 C 110 12, 220 30, 330 20 S 560 10, 704 22"
                fill="none"
                stroke="#FF9505"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
        <p className="mx-auto mt-10 mb-0 max-w-[760px] text-[length:clamp(20px,1.8vw,28px)] leading-[1.3] tracking-[-0.02em] text-balance text-dim-2">
          Our{" "}
          <span className="ai-highlight whitespace-nowrap">
            <span className="ai-spark mr-[0.15em] text-[0.8em]" aria-hidden="true">
              ✦
            </span>
            <span className="ai-shimmer">AI-native workflow</span>
          </span>{" "}
          takes care of the&nbsp;busywork.
          <br />
          <span className="font-medium text-white">
            Updating your store shouldn&apos;t feel like a&nbsp;project.
          </span>
        </p>
        <div className="mx-auto mt-[72px] grid max-w-[860px] border-y border-line-2 sm:grid-cols-3">
          {stats.map((s, i) => (
            <div
              key={s.value}
              className={`px-5 py-[22px] ${i ? "border-t border-line-2 sm:border-t-0 sm:border-l" : ""}`}
            >
              <div className="text-4xl font-semibold tracking-[-0.04em] whitespace-nowrap">{s.value}</div>
              <div className="meta mt-1.5 text-dim-3">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
