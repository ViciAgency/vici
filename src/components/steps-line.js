"use client";

import { useEffect, useRef } from "react";
import { linePath, linePoints } from "@/components/steps-line-path";
import { clamp, prefersReducedMotion } from "@/lib/motion";

// The six steps of a project, with one amber line past all of them: a tangle at
// "Discovery" that gets calmer with every step and is straight by "Launch",
// where a dot marks the moment the site goes live. The line draws itself, and
// each step lights up as the pen gets there: in one go on wide screens, where
// the steps are side by side, and as you scroll on phones and tablets, where
// they're below each other. With reduced motion it's simply there.
export default function StepsLine({ steps }) {
  const boxRef = useRef(null);
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const dotRef = useRef(null);
  const drawnRef = useRef(0); // share of the line drawn so far

  useEffect(() => {
    const box = boxRef.current;
    const svg = svgRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;
    const items = [...box.querySelectorAll("li")];
    const still = prefersReducedMotion();
    let pen = []; // [how far along, share of the line drawn by then]
    let marks = []; // share of the line drawn when the pen gets to each step
    let length = 0;
    let down = false;
    let drawn = still ? 1 : drawnRef.current;
    let raf = 0;
    let last = 0;

    const show = () => {
      path.style.strokeDashoffset = length * (1 - drawn);
      items.forEach((li, i) => li.toggleAttribute("data-wait", drawn < marks[i]));
      dot.toggleAttribute("data-wait", drawn < marks[4]);
    };

    // Works the line out again for the space there is.
    const fit = () => {
      const area = box.getBoundingClientRect();
      const css = getComputedStyle(box);
      down = css.getPropertyValue("--down").trim() === "1";
      const swing = parseFloat(css.getPropertyValue("--swing"));
      // The line runs on past the last step: to the edge of the screen, or to
      // the bottom of the section.
      const end = down
        ? box.closest("section").getBoundingClientRect().bottom - area.top
        : document.documentElement.clientWidth - area.left;
      const starts = items.map((li) => {
        const r = li.getBoundingClientRect();
        return down ? r.top - area.top : r.left - area.left;
      });
      const points = linePoints(starts, end, swing);
      const middle = swing * 1.1;
      svg.setAttribute("width", down ? middle * 2 : end);
      svg.setAttribute("height", down ? end : middle * 2);
      path.setAttribute("transform", down ? `translate(${middle} 0)` : `translate(0 ${middle})`);
      path.setAttribute("d", linePath(points, down));
      length = path.getTotalLength();
      path.style.strokeDasharray = length;
      // Below each other, the dot sits next to the number, 9px under the
      // step's top.
      dot.style.translate = down ? `${middle}px ${starts[4] + 9}px` : `${starts[4]}px ${middle}px`;

      let sum = 0;
      let far = 0;
      pen = points.map(([a, c], i) => {
        if (i) sum += Math.hypot(a - points[i - 1][0], c - points[i - 1][1]);
        far = Math.max(far, a);
        return [far, sum];
      });
      pen.forEach((p) => (p[1] /= sum));
      marks = starts.map((s, i) => (i ? (pen.find((p) => p[0] >= s)?.[1] ?? 1) : 0.02));
      show();
    };

    // How much of the line should be there by now.
    const target = () => {
      const area = box.getBoundingClientRect();
      if (!down) return area.top + 90 < innerHeight * 0.8 ? 1 : 0;
      const reach = innerHeight * 0.72 - area.top;
      if (reach <= 0) return 0;
      const next = pen.findIndex((p) => p[0] >= reach);
      if (next < 0) return 1;
      if (!next) return pen[0][1];
      const [a, b] = [pen[next - 1], pen[next]];
      return a[1] + (b[1] - a[1]) * clamp((reach - a[0]) / (b[0] - a[0] || 1));
    };

    const frame = (now) => {
      const dt = clamp((now - last) / 1000, 0, 0.05);
      last = now;
      const left = target() - drawn;
      raf = left > 0.001 ? requestAnimationFrame(frame) : 0;
      // A steady hand that slows down at the end.
      if (left > 0) drawn += raf ? Math.min(left * dt * 3, dt / 2.4) : left;
      show();
    };
    const wake = () => {
      if (raf || drawn === 1) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      // When you follow a link, Next.js hides this page instead of removing it.
      // There's nothing to measure then.
      if (!box.clientWidth) return;
      fit();
      if (!still) wake();
    });
    ro.observe(box);
    if (!still) addEventListener("scroll", wake, { passive: true });
    return () => {
      ro.disconnect();
      removeEventListener("scroll", wake);
      cancelAnimationFrame(raf);
      // It's still there when you come back to this page.
      drawnRef.current = drawn;
    };
  }, []);

  return (
    // The script reads --down (1: the steps are below each other) and --swing
    // (how far the line swings to each side, in px). The widest size is in rem
    // (1600px), like lg: Tailwind can't put px and rem sizes in order.
    <div
      ref={boxRef}
      className="relative [--down:1] [--swing:24] sm:[--swing:40] lg:[--down:0] lg:[--swing:66] min-[100rem]:[--swing:88]"
    >
      <svg
        ref={svgRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 overflow-visible"
      >
        <path
          ref={pathRef}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-amber stroke-2 lg:stroke-[2.5px] min-[100rem]:stroke-3"
        />
      </svg>
      <span
        ref={dotRef}
        aria-hidden="true"
        className="absolute -top-1.5 -left-1.5 transition-opacity duration-400 data-wait:opacity-0"
      >
        <span className="pulse-dot block h-3 w-3 rounded-full bg-amber" />
      </span>
      <ol className="m-0 grid list-none gap-11 py-0 pr-0 pl-[78px] sm:pl-[136px] lg:grid-cols-6 lg:gap-6 lg:pt-[186px] lg:pl-0 min-[100rem]:pt-[246px]">
        {steps.map((s, i) => (
          <li key={s.name} className="group transition-opacity duration-700 data-wait:opacity-25">
            <span className="meta">{String(i + 1).padStart(2, "0")}</span>
            <span className="mt-2.5 block text-[length:clamp(30px,2.45vw,46px)] leading-none font-light tracking-[-0.045em] transition-colors duration-500 group-hover:text-amber lg:mt-4">
              {s.name}
            </span>
            <p className="mt-3 mb-0 max-w-[420px] text-base leading-normal text-soft lg:mt-4">
              {s.desc}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
