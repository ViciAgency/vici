import { faqs } from "@/content/site";

// Plain <details> elements: they open and close without any JavaScript.
export default function Faq() {
  return (
    <section id="faq" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 className="h2">Questions</h2>
        <div className="border-b border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-line py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[length:clamp(18px,1.6vw,22px)] tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="text-2xl text-dim-2 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 mb-0 max-w-[620px] text-[15px] leading-normal text-dim-3">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
