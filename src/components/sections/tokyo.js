import { DrawnCircle } from "@/components/scroll-effects";

// Who we work for, as a big list. Each row turns amber on hover.
const KINDS = [
  "Bakeries",
  "Coffee roasters",
  "Sweet shops",
  "Tea shops",
  "Food makers",
  "Restaurants that sell online",
];

export default function Tokyo() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap py-[clamp(80px,9vw,140px)]">
        <div className="mb-[clamp(48px,5vw,80px)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="mb-6 font-jp text-xs font-medium tracking-[0.12em] text-[#707070]" lang="ja">
              東京
            </div>
            <h2 className="h2 max-w-[900px]">A new agency for a new way of&nbsp;shopping.</h2>
          </div>
          <p className="m-0 max-w-[340px] text-base leading-normal text-soft">
            Your storefront is no longer the only place customers find your&nbsp;products.
            <span className="mt-4 block font-medium text-white">
              We build <DrawnCircle>agent-optimized</DrawnCircle> stores that AI assistants
              can&nbsp;understand.
            </span>
          </p>
        </div>
        <ul className="m-0 list-none border-t border-line-2 p-0">
          {KINDS.map((k, i) => (
            <li
              key={k}
              className="group flex items-baseline gap-[clamp(16px,3vw,48px)] border-b border-line-2 py-[clamp(14px,1.6vw,24px)]"
            >
              <span className="meta w-8 shrink-0 text-dim-2">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[length:clamp(32px,4.6vw,80px)] leading-[0.95] font-[220] tracking-[-0.045em] transition-[color,translate] duration-500 ease-[cubic-bezier(0.2,0.75,0.15,1)] group-hover:translate-x-3 group-hover:text-amber">
                {k}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
