"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Whether to run the effects that follow the mouse. Not on phones and tablets,
// where a finger only touches the screen now and then, and not for people who
// prefer reduced motion. Changes along when the window or the device does.
const mouseEffects =
  "(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const onMouseEffectsChange = (tell) => {
  const query = window.matchMedia(mouseEffects);
  query.addEventListener("change", tell);
  return () => query.removeEventListener("change", tell);
};

export const useMouseEffects = () =>
  useSyncExternalStore(
    onMouseEffectsChange,
    () => window.matchMedia(mouseEffects).matches,
    () => false,
  );

// Latest mouse position in viewport coordinates, kept in a ref so that
// animation loops can read it without re-rendering.
export function useMouse() {
  const pos = useRef({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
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
