import Image from "next/image";
import { Fragment } from "react";
import { HangingPhotos } from "@/components/scroll-effects";
import { hangingPhotos, team } from "@/content/site";

// [maxTranslateY, startRotate, endRotate] for each hanging photo. The second
// photo sits at the top of the box and rises by up to maxTranslateY, so it has
// to stay under the box's top margin (56px at its smallest), or it covers the
// end of the text above.
const HANG = [
  [-90, -3, -1.5],
  [40, 2, 3.5],
];
// Phones get bigger photos side by side; from tablets up they spread out.
const HANG_POS = [
  "left-0 top-[20%] w-[46%] md:left-[10%] md:top-[16%] md:w-[30%] z-[1]",
  "left-[48%] top-0 w-[50%] md:left-[47%] md:w-[34%] z-[2]",
];

export function SmallOnPurpose() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap section-y-lg">
        <p className="m-0 max-w-[1100px] text-[length:clamp(36px,4.6vw,76px)] leading-[1.04] font-medium tracking-[-0.045em]">
          Hiring a new agency is a risk, so we made it a small&nbsp;one.{" "}
          <span className="text-dim-2">
            You can start with a free store check and decide after&nbsp;that.
          </span>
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
                sizes="(min-width: 1024px) 34vw, (min-width: 768px) 40vw, 50vw"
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

export function About() {
  return (
    <section id="studio" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y-lg">
        <div className="grid items-start gap-[clamp(48px,6vw,120px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div>
            <h2 className="h2">About&nbsp;us</h2>
            <p className="mt-6 mb-12 max-w-[460px] text-[17px] leading-[1.55] text-soft">
              Vici was founded by two engineers with more than ten years of combined experience,
              with the goal of using AI to help food businesses save time without
              compromising&nbsp;quality.
            </p>
            {team.map((m) => (
              <div
                key={m.name}
                className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line-2 py-[18px]"
              >
                <span className="text-[26px] font-semibold tracking-[-0.03em]">{m.name}</span>
                <span className="meta text-dim-3">
                  {m.role}
                  <span className="text-dim-1">
                    {m.langs.map((l, i) => (
                      <Fragment key={l.lang}>
                        {i > 0 && " · "}
                        <span lang={l.lang} className={l.lang === "ja" ? "font-jp" : undefined}>
                          {l.name}
                        </span>
                      </Fragment>
                    ))}
                  </span>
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
            <div className="meta mb-4 text-dim-3">Our approach</div>
            <p className="m-0 text-[length:clamp(20px,1.8vw,28px)] leading-[1.35] tracking-[-0.025em] text-soft">
              Vici is an{" "}
              <span className="whitespace-nowrap text-amber">
                <span className="ai-spark mr-[0.15em] text-[0.8em]" aria-hidden="true">
                  ✦
                </span>
                AI-native agency
              </span>
              , built around AI from the&nbsp;start. We automate the boring stuff and use the time
              we save on the decisions only a person can&nbsp;make.
              <span className="mt-4 block font-medium text-white">
                We don&apos;t write code,&nbsp;ever.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
