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

// Infinite horizontal ticker. The strip loops at half its width and speeds
// up while the page is being scrolled.
export function Marquee({ children, speed = 0.35, className = "" }) {
  const boxRef = useRef(null);
  const trackRef = useRef(null);
  const state = useRef({ x: 0, lastY: 0, v: 0 });

  useEffect(() => {
    state.current.lastY = scrollY;
  }, []);

  useFrameWhileVisible(
    boxRef,
    () => {
      const s = state.current;
      const d = scrollY - s.lastY;
      s.lastY = scrollY;
      s.v += (d - s.v) * 0.08;
      const boost = 1 + Math.min(Math.abs(s.v) * 0.12, 4);
      const track = trackRef.current;
      const half = track.scrollWidth / 2;
      s.x -= speed * boost;
      if (s.x <= -half) s.x += half;
      track.style.transform = `translate3d(${s.x}px,0,0)`;
    },
    { enabled: !prefersReducedMotion() },
  );

  return (
    <div ref={boxRef} className="overflow-hidden py-[18px]">
      <div ref={trackRef} className={`flex w-max whitespace-nowrap ${className}`}>
        {/* Four copies, so one half is always wider than the screen. */}
        {[0, 1, 2, 3].map((k) => (
          <div key={k} aria-hidden={k > 0 || undefined} className="flex">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

// Slides its row of children sideways as the parent section scrolls past.
export function Drift({ children, className = "" }) {
  const ref = useRef(null);
  const x = useRef(0);
  useFrameWhileVisible(
    ref,
    () => {
      const row = ref.current;
      const sec = row.parentElement;
      const r = sec.getBoundingClientRect();
      const p = (innerHeight - r.top) / (innerHeight + r.height);
      const max = Math.max(0, row.scrollWidth - innerWidth + 40);
      const target = -p * max * 0.9;
      x.current += (target - x.current) * 0.08;
      row.style.transform = `translate3d(${x.current}px,0,0)`;
    },
    { enabled: !prefersReducedMotion() },
  );
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

// Two photos that drift and tilt in opposite directions while scrolling.
// Each entry of `layout` is [maxTranslateY, startRotate, endRotate].
export function HangingPhotos({ children, layout }) {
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
  return (
    <div ref={ref} className="relative mt-[clamp(56px,6vw,96px)] h-[clamp(560px,62vw,940px)]">
      {children}
    </div>
  );
}
