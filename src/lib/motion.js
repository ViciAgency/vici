"use client";

import { useEffect, useRef } from "react";

export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Latest pointer position in viewport coordinates, kept in a ref so that
// animation loops can read it without re-rendering.
export function usePointer() {
  const pos = useRef({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, []);
  return pos;
}

// Runs `frame(now)` on every animation frame while `target` is on screen.
// `frame` is read from a ref, so it can close over fresh values.
export function useFrameWhileVisible(targetRef, frame, { enabled = true } = {}) {
  const frameRef = useRef(frame);
  useEffect(() => {
    frameRef.current = frame;
  });
  useEffect(() => {
    const el = targetRef.current;
    if (!el || !enabled) return;
    let raf = 0;
    let visible = false;
    const tick = (now) => {
      frameRef.current(now);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [targetRef, enabled]);
}
