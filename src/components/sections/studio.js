import Image from "next/image";
import { Fragment } from "react";
import { DrawnUnderline, HangingPhotos } from "@/components/scroll-effects";
import { hangingPhotos, team } from "@/content/site";

// [maxTranslateY, startRotate, endRotate] for each hanging photo. The second
// photo sits at the top of the box and rises by up to maxTranslateY, so it has
// to stay under the box's top margin (56px at its smallest), or it covers the
// end of the text above.
const HANG = [
  [-90, -3, -1.5],
  [40, 2, 3.5],
];
// Phones get bigger photos side by side; on tablets they spread out under the
// text; from laptops up (lg) they fill the column to the right of it.
const HANG_POS = [
  "left-0 top-[20%] w-[46%] md:left-[10%] md:top-[16%] md:w-[30%] lg:left-[2%] lg:top-[22%] lg:w-[46%] z-[1]",
  "left-[48%] top-0 w-[50%] md:left-[47%] md:w-[34%] lg:left-[46%] lg:top-[6%] lg:w-[50%] z-[2]",
];

export function SmallOnPurpose() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      {/* From laptops up the text and photos sit side by side, so the short
          statement wraps into a dense block and the photos fill the rest. */}
      <div className="wrap section-y-lg lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[clamp(48px,5vw,96px)]">
        <p className="m-0 max-w-[1100px] text-[length:clamp(36px,4.6vw,76px)] leading-[1.04] font-medium tracking-[-0.045em]">
          <span className="block">
            We work on <DrawnUnderline short>one</DrawnUnderline> project at a&nbsp;time.
          </span>
          <span className="block text-balance text-dim-2">
            Yours gets all of our&nbsp;attention.
          </span>
        </p>
        {/* The label sits under the photos, not inside their box, so a photo
            never covers it as it moves. */}
        <div>
          <HangingPhotos layout={HANG} className="lg:mt-0 lg:aspect-[6/5] lg:h-auto">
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
                  sizes="(min-width: 1024px) 32vw, (min-width: 768px) 40vw, 50vw"
                  className="block h-auto w-full border border-line"
                />
              </figure>
            ))}
          </HangingPhotos>
          <p className="meta m-0 mt-4 text-right text-dim-3">Tokyo, after dark</p>
        </div>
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
            {/* This width fits one phrase per line, in three even lines. */}
            <p className="mt-6 mb-12 max-w-[370px] text-[17px] leading-[1.55] text-balance text-soft">
              Vici was founded by two engineers with more&nbsp;than&nbsp;ten years of combined
              experience. We&nbsp;make websites, and nothing&nbsp;else.
            </p>
            {team.map((m) => (
              <div
                key={m.name}
                className="flex flex-wrap items-baseline justify-between gap-4 border-t border-line-2 py-[18px]"
              >
                <span className="text-[26px] font-semibold tracking-[-0.03em]">{m.name}</span>
                <span className="meta text-dim-4">
                  {m.role}
                  <span className="text-dim-3">
                    {/* The monospace font has no Japanese characters. In the sans
                        font, they come from the visitor's own device. */}
                    {m.langs.map((l, i) => (
                      <Fragment key={l.lang}>
                        {i > 0 && " · "}
                        <span lang={l.lang} className={l.lang === "ja" ? "font-sans" : undefined}>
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
              <span className="meta text-dim-3">/ˈviːtʃi/ · Latin · “vee-chee”</span>
            </div>
            <div className="mt-3.5 mb-10 text-[length:clamp(22px,2vw,30px)] font-medium tracking-[-0.03em]">
              “I conquered.”
            </div>
            <div className="meta mb-4 text-dim-3">Our standard</div>
            {/* What we believe in grey, what you get from it in white. */}
            <p className="m-0 text-[length:clamp(20px,1.8vw,28px)] leading-[1.35] tracking-[-0.025em]">
              <span className="block text-balance text-dim-3">
                A pretty website that&apos;s slow or easy to hack{" "}
                {/* New line from tablets up; on phones it runs on. */}
                <span className="md:block">is not an asset, it&apos;s a&nbsp;liability.</span>
              </span>{" "}
              <span className="block text-balance">
                We make sure yours&nbsp;is{" "}
                <DrawnUnderline small>beautiful, fast and&nbsp;secure.</DrawnUnderline>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
