"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, useFrameWhileVisible } from "@/lib/motion";

// An SVG path that draws itself in when it scrolls into view.
// The path must have pathLength="1" (set here).
export function DrawPath(props) {
  const ref = useRef(null);
  useEffect(() => {
    const p = ref.current;
    p.style.strokeDasharray = "1";
    if (prefersReducedMotion()) {
      p.style.strokeDashoffset = "0";
      return;
    }
    p.style.strokeDashoffset = "1.001";
    p.style.opacity = "0";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        p.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.6,0,.2,1) .25s";
        p.style.opacity = "1";
        p.style.strokeDashoffset = "0";
      },
      { threshold: 0, rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(p);
    return () => io.disconnect();
  }, []);
  return <path ref={ref} pathLength="1" {...props} />;
}

// The amber hand-drawn underline (as under "not months."). It draws itself in
// when it scrolls into view. The curve is stretched to the text's width, so a
// single short word ("one") gets its own, shorter curve: the long one, squeezed
// that much, would come out too thin. The line's thickness follows the text
// size, so text that's smaller than a headline needs `small` for a thicker one.
const UNDERLINES = {
  long: { viewBox: "0 0 710 40", d: "M6 26 C 110 12, 220 30, 330 20 S 560 10, 704 22" },
  short: { viewBox: "0 0 120 40", d: "M5 25 C 28 15, 52 29, 74 21 S 104 16, 115 22" },
};

export function DrawnUnderline({ children, short = false, small = false }) {
  const line = UNDERLINES[short ? "short" : "long"];
  return (
    <span className="relative inline-block">
      {children}
      <svg
        viewBox={line.viewBox}
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`absolute -left-[2%] w-[104%] overflow-visible ${small ? "-bottom-[0.14em] h-[0.4em]" : "-bottom-[0.12em] h-[0.22em]"}`}
      >
        <DrawPath d={line.d} fill="none" stroke="#FF9505" strokeWidth="7" strokeLinecap="round" />
      </svg>
    </span>
  );
}

// The amber hand-drawn circle (as around "Tell us what's going on"). It draws itself
// in when it scrolls into view.
export function DrawnCircle({ children, className = "" }) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -top-[10px] -left-[calc(6%+6px)] h-[calc(100%+20px)] w-[calc(112%+12px)] overflow-visible"
      >
        <DrawPath
          d="M150 8 C 90 0, 20 6, 8 28 C 0 48, 60 58, 120 54 C 180 50, 200 34, 188 18 C 178 6, 140 4, 112 8"
          fill="none"
          stroke="#FF9505"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

// Two photos that drift and tilt in opposite directions while scrolling.
// Each entry of `layout` is [maxTranslateY, startRotate, endRotate].
export function HangingPhotos({ children, layout, className = "" }) {
  const ref = useRef(null);
  const cur = useRef(0);
  useFrameWhileVisible(
    ref,
    () => {
      const box = ref.current;
      const r = box.getBoundingClientRect();
      const p = (innerHeight - r.top) / (innerHeight + r.height) - 0.5;
      cur.current += (p - cur.current) * 0.08;
      [...box.querySelectorAll("[data-hang]")].forEach((fig, i) => {
        const [y, r0, r1] = layout[i];
        fig.style.transform = `translateY(${cur.current * y * 2}px) rotate(${r0 + (r1 - r0) * (cur.current + 0.5)}deg)`;
      });
    },
    { enabled: !prefersReducedMotion() },
  );
  // On phones the box follows the screen width, so it stays just tall enough
  // for the two photos as they move. className adds to (or overrides) that.
  return (
    <div
      ref={ref}
      className={`relative mt-[clamp(56px,6vw,96px)] h-[84vw] md:h-[52vw] ${className}`}
    >
      {children}
    </div>
  );
}
