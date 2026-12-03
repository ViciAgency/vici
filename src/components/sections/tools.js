import { Fragment } from "react";
import { Marquee } from "@/components/scroll-effects";
import { tools } from "@/content/site";

export default function Tools() {
  return (
    <section className="border-t border-line bg-ink text-white">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center border-y border-line-2">
        <span className="meta relative z-[2] whitespace-nowrap border-r border-line-2 bg-ink py-[18px] pr-6 pl-[clamp(20px,3vw,48px)] text-dim-3">
          We build with
        </span>
        <Marquee className="text-xl tracking-[-0.01em] text-soft">
          {tools.map((t) => (
            <Fragment key={t}>
              <span className="px-7">{t}</span>
              <span aria-hidden="true" className="text-line-3">
                /
              </span>
            </Fragment>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
