"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useFrameWhileVisible, usePointer } from "@/lib/motion";

// Adds `ready` to <body> after first paint, which starts the headline reveal.
export function RevealReady() {
  useEffect(() => {
    let r2 = 0;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => document.body.classList.add("ready"));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, []);
  return null;
}

// Field of dots behind the hero: a slow wave, pushed away by the pointer.
export function HeroDots() {
  const canvasRef = useRef(null);
  const pointer = usePointer();
  const size = useRef({ w: 0, h: 0 });
  const t0 = useRef(0);

  const draw = (now) => {
    const cv = canvasRef.current;
    const ctx = cv.getContext("2d");
    const { w: W, h: H } = size.current;
    const t = (now - t0.current) / 1000;
    ctx.clearRect(0, 0, W, H);
    const r = cv.getBoundingClientRect();
    const lx = pointer.current.x - r.left;
    const ly = pointer.current.y - r.top;
    const S = 24;
    for (let y = S / 2; y < H; y += S) {
      for (let x = S / 2; x < W; x += S) {
        const fx = x / W - 0.7;
        const fy = y / H - 0.35;
        const mask = Math.max(0, 1 - Math.hypot(fx * 1.3, fy * 1.6) * 1.5);
        if (mask <= 0) continue;
        const wave = (Math.sin(x * 0.012 + t * 1.2) + Math.sin(y * 0.016 - t * 0.9)) * 0.25 + 0.5;
        const d = Math.hypot(x - lx, y - ly);
        const near = Math.max(0, 1 - d / 170);
        const rad = 1 + wave * 0.6 + near * 2.6;
        const a = (0.18 + wave * 0.25 + near * 0.6) * mask;
        const dx = near ? ((x - lx) / (d || 1)) * near * 10 : 0;
        const dy = near ? ((y - ly) / (d || 1)) * near * 10 : 0;
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(x + dx, y + dy, rad, 0, 6.283);
        ctx.fill();
      }
    }
  };

  useEffect(() => {
    const cv = canvasRef.current;
    const host = cv.parentElement;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    t0.current = performance.now();
    const resize = () => {
      const W = host.clientWidth;
      const H = host.clientHeight;
      size.current = { w: W, h: H };
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion()) draw(t0.current);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrameWhileVisible(canvasRef, draw, { enabled: !prefersReducedMotion() });

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 block h-full w-full"
    />
  );
}

const GLYPHS = "!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// A word that scrambles into place: after load, every 7s, and when its line is hovered.
export function ScrambleWord({ text, frames = 36 }) {
  const rootRef = useRef(null);
  const ghostRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ghost = ghostRef.current;
    const overlay = overlayRef.current;
    let timer = 0;
    const run = () => {
      clearInterval(timer);
      let f = 0;
      ghost.style.color = "transparent";
      timer = setInterval(() => {
        f++;
        overlay.textContent = [...text]
          .map((c, i) =>
            /\s|\./.test(c) || f > (frames * (i + 1)) / text.length
              ? c
              : GLYPHS[(Math.random() * GLYPHS.length) | 0],
          )
          .join("");
        if (f >= frames) {
          clearInterval(timer);
          overlay.textContent = "";
          ghost.style.color = "";
        }
      }, 36);
    };
    const first = setTimeout(run, 900);
    const every = setInterval(run, 7000);
    const line = rootRef.current.parentElement;
    line.addEventListener("pointerenter", run);
    return () => {
      clearTimeout(first);
      clearInterval(every);
      clearInterval(timer);
      line.removeEventListener("pointerenter", run);
    };
  }, [text, frames]);

  return (
    <span ref={rootRef} className="relative inline-block text-amber">
      <span ref={ghostRef}>{text}</span>
      <span
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-full whitespace-nowrap"
      />
    </span>
  );
}

const tokyoTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tokyo",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

// Current time in Tokyo, with a blinking colon. Filled in after hydration.
export function TokyoClock({ className = "text-dim-3" }) {
  const [time, setTime] = useState(null);
  const [dim, setDim] = useState(false);

  useEffect(() => {
    const tick = () => setTime(tokyoTime.format(new Date()).split(":"));
    tick();
    const clock = setInterval(tick, 15000);
    const blink = prefersReducedMotion() ? 0 : setInterval(() => setDim((d) => !d), 1000);
    return () => {
      clearInterval(clock);
      clearInterval(blink);
    };
  }, []);

  const [h, m] = time ?? ["--", "--"];
  return (
    <span className={`meta tabular-nums ${className}`} suppressHydrationWarning>
      Tokyo {h}
      <span className="transition-opacity duration-300" style={{ opacity: dim ? 0.2 : 1 }}>
        :
      </span>
      {m}
    </span>
  );
}
