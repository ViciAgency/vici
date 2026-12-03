"use client";

import { useRef } from "react";
import { process } from "@/content/site";
import { clamp, prefersReducedMotion, useFrameWhileVisible } from "@/lib/motion";

const { steps, totalDays, calendarDays } = process;
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Which step a given day belongs to.
const stepOf = (day) => {
  let s = 0;
  steps.forEach((st, i) => {
    if (day >= st.startDay) s = i;
  });
  return s;
};

export default function Process() {
  const sectionRef = useRef(null);
  const cellsRef = useRef([]);
  const legendRef = useRef([]);
  const counterRef = useRef(null);
  const last = useRef(-1);

  const update = () => {
    const sec = sectionRef.current;
    const r = sec.getBoundingClientRect();
    const vh = innerHeight;
    // Large screens: the section is tall and its content is pinned, so progress
    // runs from pin to unpin. Small screens: it fills as the section passes.
    const pinned = r.height > vh * 1.5;
    const p = prefersReducedMotion()
      ? 1
      : pinned
        ? clamp(-r.top / (r.height - vh))
        : clamp((vh * 0.85 - r.top) / (r.height * 0.8));
    const d = p * totalDays;
    if (Math.abs(d - last.current) < 0.01) return;
    last.current = d;
    const current = stepOf(d);

    cellsRef.current.forEach((cell, i) => {
      if (!cell) return;
      const s = stepOf(i);
      const on = i < d && i < totalDays;
      const colour = steps[s].fill;
      cell.style.background = on ? colour : "transparent";
      cell.style.borderColor = on ? colour : "#1E1E1E";
      cell.firstChild.style.color = on && s >= 2 ? "#0A0A0A" : "#5A5A5A";
    });
    counterRef.current.textContent = d >= totalDays - 0.05 ? "Live" : `Day ${Math.round(d)}`;
    legendRef.current.forEach((row, i) => {
      row.style.color = i === current ? "#FFFFFF" : i < current ? "#8A8A8A" : "#3A3A3A";
    });
  };

  useFrameWhileVisible(sectionRef, update);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-line bg-ink text-white lg:h-[360vh]"
    >
      <div className="section-y flex flex-col justify-center lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:py-0">
        <div className="wrap w-full">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="h2">How it&nbsp;works</h2>
            <p className="m-0 max-w-[420px] text-base leading-normal text-soft">
              No guesswork. Four simple steps, from first chat to launch. Here’s what that usually
              looks like for a business&nbsp;website.
            </p>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <div className="mb-3.5 flex items-baseline justify-between">
                <span className="meta border border-line-3 px-[9px] py-[5px] text-white">
                  Example · Business website
                </span>
                <span className="meta text-dim-2">About 3–4 weeks</span>
              </div>
              <div className="mb-2 grid grid-cols-7 gap-1.5">
                {WEEKDAYS.map((d) => (
                  <span key={d} className="meta text-[10px] text-dim-1">
                    {d}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: calendarDays }, (_, i) => (
                  <div
                    key={i}
                    ref={(el) => {
                      cellsRef.current[i] = el;
                    }}
                    className="relative box-border flex aspect-square items-end border border-line p-2 transition-[background,border-color] duration-[350ms]"
                  >
                    <span className="meta text-[10px] text-dim-1">{i + 1}</span>
                  </div>
                ))}
              </div>
              <p className="mt-[18px] mb-0 text-sm leading-[1.55] text-dim-3">
                This is an estimate, not a promise. A one-page site can be live in about 2 weeks,
                while bigger builds, lots of content or extra rounds of changes can take longer.
                You’ll get your own timeline with your&nbsp;quote.
              </p>
            </div>

            <div>
              <div
                ref={counterRef}
                className="mb-6 text-[length:clamp(56px,6vw,100px)] font-semibold leading-[0.9] tracking-[-0.06em]"
              >
                Day 0
              </div>
              <div className="border-t border-line">
                {steps.map((s, i) => (
                  <div
                    key={s.name}
                    ref={(el) => {
                      legendRef.current[i] = el;
                    }}
                    className="grid grid-cols-[14px_minmax(0,1fr)_auto] items-baseline gap-3.5 border-b border-line py-4 text-dim-1 transition-colors duration-300"
                  >
                    <span className="h-2.5 w-2.5 self-center" style={{ background: s.swatch }} />
                    <span>
                      <span className="text-[22px] font-semibold tracking-[-0.03em]">{s.name}</span>
                      <span className="mt-1 block text-sm text-dim-3">{s.desc}</span>
                    </span>
                    <span className="meta text-inherit">{s.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
