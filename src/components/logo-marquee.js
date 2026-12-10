"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { clamp, prefersReducedMotion, useFrameWhileVisible } from "@/lib/motion";

const SPEED = 0.3;
// How far from the cursor (px) a logo starts to grow, and how much it grows.
const REACH = 260;
const GROW = 0.45;
// Momentum after a throw: share of speed kept each frame.
const FRICTION = 0.95;
// Degrees of skew per px/frame of speed, and the most it can lean.
const SKEW = 0.35;
const MAX_SKEW = 14;

// Endless row of logos.
// - Speeds up while the page scrolls.
// - Mouse hover: slows to a crawl; logos near the cursor grow and turn to brand colour.
// - Drag (mouse or touch): grab and throw it either way; it leans with its speed,
//   then eases back to its normal drift.
// `items` is [{ name, logo }], with icons in public/logos and public/logos/color.
export default function LogoMarquee({ items }) {
  const boxRef = useRef(null);
  const trackRef = useRef(null);
  const s = useRef({
    x: 0,
    lastY: 0,
    v: 0, // smoothed page-scroll speed
    m: 1, // auto-drift multiplier (eases to 0.2 on hover)
    hover: false,
    cx: 0,
    dragging: false,
    lastX: 0,
    dv: 0, // drag speed, px per frame
    throwV: 0, // momentum left after letting go
    skew: 0,
  });

  useEffect(() => {
    s.current.lastY = scrollY;
  }, []);

  useFrameWhileVisible(
    boxRef,
    () => {
      const st = s.current;
      const d = scrollY - st.lastY;
      st.lastY = scrollY;
      st.v += (d - st.v) * 0.08;
      const boost = 1 + Math.min(Math.abs(st.v) * 0.12, 4);
      st.m += ((st.hover || st.dragging ? 0.2 : 1) - st.m) * 0.06;

      let speed; // px this frame, positive = moving right
      if (st.dragging) {
        speed = st.dv;
        st.dv *= 0.8; // holding still while grabbed means no throw
      } else {
        st.throwV *= FRICTION;
        speed = st.throwV - SPEED * boost * st.m;
        st.x += speed;
      }

      const track = trackRef.current;
      const half = track.scrollWidth / 2;
      while (st.x <= -half) st.x += half;
      while (st.x > 0) st.x -= half;

      st.skew += (clamp(-speed * SKEW, -MAX_SKEW, MAX_SKEW) - st.skew) * 0.12;
      track.style.transform = `translate3d(${st.x}px,0,0) skewX(${st.skew.toFixed(2)}deg)`;

      for (const el of track.querySelectorAll("[data-item]")) {
        let k = 0;
        if (st.hover) {
          const r = el.getBoundingClientRect();
          k = Math.max(0, 1 - Math.abs(r.left + r.width / 2 - st.cx) / REACH);
        }
        const cur = Number(el.dataset.k || 0);
        const next = cur + (k - cur) * 0.15;
        el.dataset.k = next;
        el.style.transform = `scale(${1 + next * GROW})`;
        el.querySelector("[data-color]").style.opacity = next;
        el.querySelector("[data-name]").style.color = next > 0.5 ? "#fff" : "";
      }
    },
    { enabled: !prefersReducedMotion() },
  );

  const onEnter = (e) => {
    if (e.pointerType !== "mouse") return;
    s.current.hover = true;
    s.current.cx = e.clientX;
  };

  const onDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const st = s.current;
    st.dragging = true;
    st.lastX = e.clientX;
    st.dv = 0;
    st.throwV = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onMove = (e) => {
    const st = s.current;
    st.cx = e.clientX;
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    st.lastX = e.clientX;
    st.x += dx;
    st.dv += (dx - st.dv) * 0.5;
  };

  const onUp = () => {
    const st = s.current;
    if (!st.dragging) return;
    st.dragging = false;
    st.throwV = clamp(st.dv, -60, 60);
  };

  return (
    <div
      ref={boxRef}
      onPointerEnter={onEnter}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") s.current.hover = false;
      }}
      className="cursor-grab overflow-hidden py-6 select-none touch-pan-y active:cursor-grabbing"
    >
      <div ref={trackRef} className="flex w-max items-center whitespace-nowrap">
        {/* Four copies, so one half is always wider than the screen. */}
        {[0, 1, 2, 3].map((k) => (
          <div key={k} aria-hidden={k > 0 || undefined} className="flex items-center">
            {items.map((t) => (
              <span key={t.logo} data-item className="flex flex-none items-center gap-4 px-14">
                <span className="relative h-9 w-9">
                  <Image
                    src={`/logos/${t.logo}.svg`}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                    draggable={false}
                  />
                  <Image
                    data-color
                    src={`/logos/color/${t.logo}.svg`}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                    draggable={false}
                    className="absolute inset-0 opacity-0"
                  />
                </span>
                <span
                  data-name
                  className="text-[28px] font-medium tracking-[-0.03em] text-dim-3"
                >
                  {t.name}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
