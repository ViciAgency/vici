import StepsLine from "@/components/steps-line";
import { steps } from "@/content/site";

export default function Tokyo() {
  return (
    <section className="overflow-hidden border-t border-line bg-ink text-white">
      <div className="wrap py-[clamp(80px,9vw,140px)]">
        <div className="mb-[clamp(48px,5vw,80px)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="meta mb-5 text-dim-3">How it works</div>
            <h2 className="h2 max-w-[900px]">
              <span className="block">Six steps,</span>{" "}
              <span className="block">no&nbsp;surprises.</span>
            </h2>
          </div>
          <p className="m-0 max-w-[340px] text-base leading-normal text-soft">
            No guessing. We follow the same tried‑and‑tested process for every&nbsp;project.
          </p>
        </div>
        <StepsLine steps={steps} />
      </div>
    </section>
  );
}
