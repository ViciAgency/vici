"use client";

import { useEffect, useRef } from "react";
import { VICI_MASK } from "@/components/vici-mask";
import { useMouse, useMouseEffects } from "@/lib/motion";

let decodedMask = null;
const getMask = () => {
  if (!decodedMask) {
    const raw = atob(VICI_MASK.b);
    const bits = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bits[i] = raw.charCodeAt(i);
    decodedMask = { ...VICI_MASK, bits };
  }
  return decodedMask;
};

// Giant "VICI" at the foot of the page, made of particles that scatter
// away from the mouse and spring back. On phones and tablets they stay in
// place. Before the particles are built it shows as dotted text, which is also
// what it falls back to without JS.
export default function FooterWordmark() {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const mouse = useMouse();
  const moves = useMouseEffects();

  useEffect(() => {
    const box = boxRef.current;
    const cv = canvasRef.current;
    const ctx = cv.getContext("2d");
    let parts = [];
    let FW = 0;
    let FH = 0;

    const paint = () => {
      ctx.clearRect(0, 0, FW, FH);
      ctx.fillStyle = "#fff";
      for (const p of parts) ctx.fillRect(p.x - 1.6, p.y - 1.6, 3.2, 3.2);
    };

    const build = () => {
      const b = box.getBoundingClientRect();
      if (b.width < 2 || b.height < 2) return;
      FW = b.width;
      FH = b.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = FW * dpr;
      cv.height = FH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const M = getMask();
      const fs = parseFloat(getComputedStyle(box).fontSize) || FW * 0.31;
      const step = Math.max(6, (FW / 180) | 0);
      const k = M.S / fs;
      parts = [];
      for (let y = 0; y < FH; y += step) {
        for (let x = 0; x < FW; x += step) {
          const u = Math.round((x - FW / 2) * k + M.cx);
          const v = Math.round((y - FH * 0.99) * k + M.by);
          if (u < 0 || v < 0 || u >= M.W || v >= M.H) continue;
          const i = v * M.W + u;
          if (M.bits[i >> 3] & (128 >> (i & 7))) {
            parts.push({
              hx: x,
              hy: y,
              x: moves ? x + (Math.random() - 0.5) * 300 : x,
              y: moves ? y + FH * 0.6 : y,
              vx: 0,
              vy: 0,
            });
          }
        }
      }
      if (!parts.length) return;
      box.style.backgroundImage = "none";
      if (!moves) paint();
    };

    // Each frame: push particles away from the mouse, spring them home.
    const frame = () => {
      const b = cv.getBoundingClientRect();
      const lx = mouse.current.x - b.left;
      const ly = mouse.current.y - b.top;
      for (const p of parts) {
        const dx = p.x - lx;
        const dy = p.y - ly;
        const d2 = dx * dx + dy * dy;
        if (d2 < 14000) {
          const f = ((14000 - d2) / 14000) * 3.2;
          const d = Math.sqrt(d2) || 1;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx += (p.hx - p.x) * 0.06;
        p.vy += (p.hy - p.y) * 0.06;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;
      }
      paint();
    };

    let raf = 0;
    let visible = false;
    const tick = () => {
      frame();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && moves) raf = requestAnimationFrame(tick);
    });
    io.observe(box);

    let lastWidth = 0;
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      if (w && w !== lastWidth) {
        lastWidth = w;
        build();
      }
    });
    ro.observe(box);
    // Rebuild once the wordmark font has loaded, since it sets the box size.
    document.fonts.ready.then(build);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [mouse, moves]);

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      // Sized to the screen up to 1920px wide, like .wrap, then it stays at
      // that size, centred.
      className="relative mx-auto -mb-[min(3vw,57.6px)] max-w-[1920px] text-center font-display text-[length:min(31vw,595.2px)] leading-[0.74] font-bold tracking-[0.01em] text-transparent"
      style={{
        backgroundImage: "radial-gradient(circle, #FFFFFF 2px, transparent 2.6px)",
        backgroundSize: "9px 9px",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
      }}
    >
      VICI
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
