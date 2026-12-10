import Image from "next/image";
import { Drift } from "@/components/scroll-effects";
import { tokyoPhotos } from "@/content/site";

export default function Tokyo() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap pt-[clamp(80px,9vw,140px)]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-6 font-jp text-xs font-medium tracking-[0.12em] text-[#707070]" lang="ja">
              東京
            </div>
            <h2 className="h2 max-w-[900px]">Tokyo is the busiest food city in the&nbsp;world.</h2>
          </div>
          <p className="m-0 max-w-[340px] text-base leading-normal text-soft">
            Your time is better spent on your guests than on your Shopify settings.
            <span className="mt-4 block font-medium text-white">Leave the store to&nbsp;us.</span>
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
                className="object-cover grayscale transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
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
