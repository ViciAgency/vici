import { HeroDots, RevealReady, ScrambleWord, TokyoClock } from "@/components/hero-effects";

function Line({ index, children }) {
  return (
    <span className="ln">
      <span style={{ transitionDelay: `${0.12 + index * 0.14}s` }}>{children}</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="relative bg-ink text-white">
      <HeroDots />
      <RevealReady />
      <div className="wrap relative pt-[clamp(48px,8vw,128px)]">
        <div className="mb-7 flex flex-wrap justify-between gap-4">
          <span className="meta text-dim-3">Independent web studio</span>
          <TokyoClock />
        </div>
        <h1 className="m-0 max-w-[1400px] text-[length:clamp(44px,7.8vw,136px)] leading-[0.9] font-semibold tracking-[-0.065em]">
          <Line index={0}>Every business</Line>
          <Line index={1}>needs a website.</Line>
          <Line index={2}>
            <span className="text-dim-1">
              Yours needs a <ScrambleWord text="good" />
              &nbsp;one.
            </span>
          </Line>
        </h1>
        <div className="flex flex-wrap items-end justify-between gap-8 py-[clamp(36px,4vw,56px)]">
          <p className="m-0 max-w-[460px] text-[19px] leading-[1.45] text-soft">
            It&apos;s often the first thing a customer sees, before they call, visit or buy. Vici
            is a two-person studio in Tokyo that designs, builds and looks after websites and
            online stores for small&nbsp;businesses.
          </p>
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
        </div>
      </div>
    </section>
  );
}
