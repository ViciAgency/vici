import { DrawnUnderline } from "@/components/scroll-effects";
import { stats } from "@/content/site";

export default function Manifesto() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap section-y-lg text-center">
        <div className="meta mb-10 text-dim-3">Why Vici</div>
        <div className="text-[length:clamp(64px,12.5vw,220px)] leading-[0.86] font-semibold tracking-[-0.07em]">
          Weeks,
          <br />
          <DrawnUnderline>not months.</DrawnUnderline>
        </div>
        <p className="mx-auto mt-10 mb-0 max-w-[760px] text-[length:clamp(20px,1.8vw,28px)] leading-[1.3] tracking-[-0.02em] text-balance text-dim-2">
          Fast, without being&nbsp;sloppy.{" "}
          {/* Its own line everywhere: grey and white running on together in
              centred text reads badly on phones. */}
          <span className="mt-2 block font-medium text-white">
            No technical knowledge needed. The boring stuff is on&nbsp;us.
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
