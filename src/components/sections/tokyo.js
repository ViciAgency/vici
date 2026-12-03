import Image from "next/image";
import { Drift } from "@/components/scroll-effects";
import { tokyoPhotos } from "@/content/site";

export default function Tokyo() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap pt-[clamp(80px,9vw,140px)]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="meta mb-6 text-dim-3">Tokyo</div>
            <h2 className="h2 max-w-[900px]">Made for the small businesses that make&nbsp;Tokyo.</h2>
          </div>
          <p className="m-0 max-w-[340px] text-base leading-normal text-soft">
            The ramen counters, flower shops and corner cafés. They deserve websites as good as the
            big brands&nbsp;get.
          </p>
        </div>
      </div>
      <Drift className="flex items-end gap-5 pb-[clamp(80px,9vw,140px)] pl-[clamp(20px,3vw,44px)]">
        {tokyoPhotos.map((p) => (
          <figure key={p.caption} className="group m-0 flex-none" style={{ width: p.w }}>
            <div
              className="relative overflow-hidden border border-line bg-ink-3"
              style={{ height: p.h }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={`${p.w}px`}
                placeholder="blur"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
                style={{ objectPosition: p.pos }}
              />
            </div>
            <figcaption className="meta mt-3 text-dim-2">{p.caption}</figcaption>
          </figure>
        ))}
      </Drift>
    </section>
  );
}
