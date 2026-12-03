import Image from "next/image";
import { HangingPhotos } from "@/components/scroll-effects";
import { hangingPhotos, rejectedColours, team } from "@/content/site";

// [maxTranslateY, startRotate, endRotate] for each hanging photo.
const HANG = [
  [-90, -3, -1.5],
  [120, 2, 3.5],
];
const HANG_POS = ["left-[10%] top-[16%] w-[30%] z-[1]", "left-[47%] top-0 w-[34%] z-[2]"];

export function SmallOnPurpose() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap section-y-lg">
        <p className="m-0 max-w-[1100px] text-[length:clamp(36px,4.6vw,76px)] leading-[1.04] font-medium tracking-[-0.045em]">
          Small on purpose. Two people, one project at a time.{" "}
          <span className="text-dim-2">You&apos;ll always talk to the people building your&nbsp;site.</span>
        </p>
        <HangingPhotos layout={HANG}>
          {hangingPhotos.map((p, i) => (
            <figure
              key={p.alt}
              data-hang=""
              className={`absolute m-0 ${HANG_POS[i]}`}
              style={{ transform: `rotate(${HANG[i][1]}deg)` }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 34vw, 40vw"
                className="block h-auto w-full border border-line"
              />
            </figure>
          ))}
          <span className="meta absolute right-0 bottom-0 text-dim-2">Tokyo, after dark</span>
        </HangingPhotos>
      </div>
    </section>
  );
}

function Crossed({ name, hex }) {
  return (
    <span title={name} className="relative inline-block h-[34px] w-[34px] border border-line-2" style={{ background: hex }}>
      <svg viewBox="0 0 34 34" className="absolute -inset-px h-9 w-9" aria-hidden="true">
        <line x1="2" y1="32" x2="32" y2="2" stroke="#0A0A0A" strokeWidth="3" />
        <line x1="2" y1="32" x2="32" y2="2" stroke="#FFFFFF" strokeWidth="1.2" />
      </svg>
    </span>
  );
}

export function About() {
  return (
    <section id="studio" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y-lg">
        <div className="grid items-start gap-[clamp(48px,6vw,120px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
            <div className="meta mb-6 text-dim-3">About</div>
            <h2 className="h2">The&nbsp;team</h2>
            <p className="mt-6 mb-12 max-w-[460px] text-[17px] leading-[1.55] text-soft">
              We&apos;re a two-person studio, and we work on one project at a time. Whatever
              we&apos;re building, it has our full attention, start to&nbsp;finish.
            </p>
            {team.map((m) => (
              <div
                key={m.name}
                className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line-2 py-[18px]"
              >
                <span className="text-[26px] font-semibold tracking-[-0.03em]">{m.name}</span>
                <span className="meta text-dim-3">
                  {m.role}
                  <span className="text-dim-1">{m.langs}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="lg:border-l lg:border-line-2 lg:pl-[clamp(32px,4vw,72px)]">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="text-[length:clamp(56px,6vw,104px)] leading-[0.9] font-semibold tracking-[-0.06em]">
                Vici
              </span>
              <span className="meta text-dim-3">/ˈviː.tʃi/ · Latin · “vee-chee”</span>
            </div>
            <div className="mt-3.5 mb-10 text-[length:clamp(22px,2vw,30px)] font-medium tracking-[-0.03em]">
              “I conquered.”
            </div>
            <div className="meta mb-4 text-dim-3">Why now</div>
            <p className="m-0 text-[length:clamp(20px,1.8vw,28px)] leading-[1.35] tracking-[-0.025em] text-dim-3">
              Years of building websites at other agencies taught me what clients really need, and
              what gets in the way. AI gave me the tools to do it faster.{" "}
              <span className="text-white">And so Vici was&nbsp;born.</span>
            </p>

            <div className="mt-14 border-t border-line-2 pt-7">
              <div className="meta mb-[18px] text-dim-2">How this site was made</div>
              <div className="flex flex-wrap items-center gap-2.5">
                {rejectedColours.map((c) => (
                  <Crossed key={c.name} {...c} />
                ))}
                <span className="mx-1.5 text-dim-1">→</span>
                <span title="Black" className="inline-block h-[34px] w-[34px] border border-white bg-ink" />
                <span title="Amber" className="inline-block h-[34px] w-[34px] border border-amber bg-amber" />
              </div>
              <p className="mt-[18px] mb-0 max-w-[520px] text-[15px] leading-[1.55] text-dim-3">
                More than a dozen accent colours, two tries at white sections and over 50 versions
                later, we landed on black and amber. We&apos;ll be just as picky with&nbsp;yours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
