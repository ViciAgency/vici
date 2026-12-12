"use client";

import { useEffect, useRef } from "react";

// A 1px frame whose border glows amber around the mouse cursor, like the
// hairlines in the old Grid hero. It follows the cursor anywhere in the same
// section, so the glow comes on as the cursor gets close. The frame's own
// background is what shows as the border, so give the child an opaque
// background (see .lit-border in globals.css).
export default function LitBorder({ className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const area = el.closest("section") ?? el;
    let cursor = null;

    const place = () => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${cursor.x - r.left}px`);
      el.style.setProperty("--gy", `${cursor.y - r.top}px`);
    };
    const move = (e) => {
      if (e.pointerType !== "mouse") return;
      cursor = { x: e.clientX, y: e.clientY };
      place();
      el.dataset.lit = "";
    };
    const leave = () => delete el.dataset.lit;
    // Scrolling moves the card under a cursor that stays still.
    const scroll = () => {
      if (cursor && "lit" in el.dataset) place();
    };

    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <div ref={ref} className={`lit-border p-px ${className}`}>
      {children}
    </div>
  );
}
