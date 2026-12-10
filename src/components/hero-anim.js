"use client";

import { Fragment, useEffect, useRef } from "react";
import { clamp, prefersReducedMotion, useFrameWhileVisible, usePointer } from "@/lib/motion";

// Animated pieces for the hero concepts (round 3). Each one only animates
// while it is on screen, and stays still for people who ask for reduced motion.

// Keeps a canvas sized to its parent. `onFit({ w, h, dpr })` runs after
// every resize.
export function useFitCanvas(ref, dprCap, onFit) {
  const fitRef = useRef(onFit);
  useEffect(() => {
    fitRef.current = onFit;
  });
  useEffect(() => {
    const cv = ref.current;
    const host = cv.parentElement;
    const fit = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, dprCap);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      fitRef.current?.({ w, h, dpr });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    return () => ro.disconnect();
  }, [ref, dprCap]);
}

// Pointer position relative to an element, or null if the pointer has not
// moved yet.
export function localPointer(pointer, el) {
  if (pointer.current.x < -9000) return null;
  const r = el.getBoundingClientRect();
  return { x: pointer.current.x - r.left, y: pointer.current.y - r.top };
}

/* ------------------------------------------------------------------ */
/* Steam: a line-drawn bowl, with steam that the cursor pushes away */
/* ------------------------------------------------------------------ */

function sprite(rgb) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(${rgb},1)`);
  g.addColorStop(0.45, `rgba(${rgb},0.35)`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return c;
}

export function Steam() {
  const ref = useRef(null);
  const pointer = usePointer();
  const st = useRef({ ps: [], white: null, warm: null, t0: 0, last: 0 });
  const size = useRef({ w: 0, h: 0, dpr: 1 });

  const bowl = ({ w, h }) => {
    const desk = w >= 1024;
    const r = desk ? Math.min(170, w * 0.1) : Math.min(110, w * 0.26);
    return { x: desk ? w * 0.75 : w * 0.5, y: h - r - (desk ? 90 : 48), r };
  };

  const draw = (now) => {
    const s = st.current;
    const cv = ref.current;
    const { w, h, dpr } = size.current;
    if (!s.white || !w) return;
    const ctx = cv.getContext("2d");
    const dt = Math.min(3, (now - (s.last || now)) / 16.67);
    s.last = now;
    const t = (now - s.t0) / 1000;
    const b = bowl(size.current);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // New steam, once the bowl has been drawn.
    if (t > 1 && s.ps.length < 260) {
      for (let k = 0; k < 2; k++) {
        s.ps.push({
          x: b.x + (Math.random() - 0.5) * b.r * 1.3,
          y: b.y - 2,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -(0.45 + Math.random() * 0.7),
          age: 0,
          life: 200 + Math.random() * 180,
          size: b.r * (0.22 + Math.random() * 0.2),
          seed: Math.random() * 100,
          warm: Math.random() < 0.2,
        });
      }
    }

    const lp = localPointer(pointer, cv);
    ctx.globalCompositeOperation = "lighter";
    s.ps = s.ps.filter((p) => {
      p.age += dt;
      if (p.age > p.life) return false;
      const k = p.age / p.life;
      p.vx += Math.sin(p.y * 0.012 + t * 0.8 + p.seed) * 0.02 * dt;
      p.vx *= 0.985;
      p.vy -= 0.002 * dt;
      if (lp) {
        const dx = p.x - lp.x;
        const dy = p.y - lp.y;
        const d = Math.hypot(dx, dy);
        if (d < 170) {
          const f = (1 - d / 170) * 0.45 * dt;
          p.vx += (dx / (d || 1)) * f;
          p.vy += (dy / (d || 1)) * f * 0.6;
        }
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const sz = p.size * (1 + k * 3.4);
      ctx.globalAlpha = Math.sin(Math.PI * k) * (p.warm ? 0.11 : 0.075);
      ctx.drawImage(p.warm ? s.warm : s.white, p.x - sz / 2, p.y - sz / 2, sz, sz);
      return true;
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";

    // The bowl draws itself in over the first second.
    const e = 1 - (1 - clamp(t / 1.1)) ** 3;
    ctx.strokeStyle = "#ff9505";
    ctx.lineWidth = 1.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.ellipse(b.x, b.y, b.r, b.r * 0.14, 0, Math.PI, Math.PI + Math.PI * 2 * e);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * e);
    ctx.stroke();
    const foot = clamp((e - 0.7) / 0.3);
    if (foot > 0) {
      ctx.beginPath();
      ctx.moveTo(b.x - b.r * 0.32 * foot, b.y + b.r + 8);
      ctx.lineTo(b.x + b.r * 0.32 * foot, b.y + b.r + 8);
      ctx.stroke();
    }
  };

  useFitCanvas(ref, 2, (fit) => {
    size.current = fit;
    if (prefersReducedMotion()) draw(performance.now());
  });

  useEffect(() => {
    const s = st.current;
    s.white = sprite("255,255,255");
    s.warm = sprite("255,149,5");
    s.t0 = performance.now() - (prefersReducedMotion() ? 5000 : 0);
    if (prefersReducedMotion()) draw(performance.now());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrameWhileVisible(ref, draw, { enabled: !prefersReducedMotion() });

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 block h-full w-full" />;
}

/* ------------------------------------------------------------------ */
/* Weight: letters get heavier and turn amber near the cursor       */
/* ------------------------------------------------------------------ */

export function WeightHeadline({ lines, text, className = "", min = 220, max = 860 }) {
  const ref = useRef(null);
  const pointer = usePointer();
  const st = useRef({ els: [], pos: [], cur: [], t0: 0 });

  useEffect(() => {
    const h1 = ref.current;
    const s = st.current;
    s.els = [...h1.querySelectorAll("[data-ch]")];
    s.cur = s.els.map(() => 0);
    s.last = s.els.map(() => min);
    s.t0 = performance.now();
    // Measure every letter at rest, relative to the heading.
    const measure = () => {
      s.els.forEach((el) => (el.style.fontWeight = String(min)));
      s.last = s.els.map(() => min);
      const hr = h1.getBoundingClientRect();
      s.pos = s.els.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - hr.left + r.width / 2, y: r.top - hr.top + r.height / 2 };
      });
      s.fs = parseFloat(getComputedStyle(h1).fontSize);
    };
    document.fonts.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(h1);
    return () => ro.disconnect();
  }, [min]);

  useFrameWhileVisible(
    ref,
    (now) => {
      const s = st.current;
      const h1 = ref.current;
      if (!s.pos.length) return;
      const t = (now - s.t0) / 1000;
      const hr = h1.getBoundingClientRect();
      const lp = localPointer(pointer, h1);
      const R = s.fs * 1.5;
      s.els.forEach((el, i) => {
        const p = s.pos[i];
        let k = 0;
        if (lp) {
          const d = Math.hypot(p.x - lp.x, (p.y - lp.y) * 1.3);
          k = Math.exp(-((d / R) ** 2));
        }
        // A slow wave runs through the letters, so it's alive without a cursor.
        const wave = Math.max(0, Math.sin(p.x / hr.width * 6.283 - t * 1.4 + p.y * 0.004)) ** 6 * 0.55;
        const target = Math.max(k, wave);
        s.cur[i] += (target - s.cur[i]) * 0.12;
        const v = s.cur[i];
        // Only touch the DOM when a letter visibly changes (in steps of 10
        // weight units), which keeps relayouts to a minimum.
        const wt = Math.round((min + (max - min) * v) / 10) * 10;
        if (wt === s.last[i]) return;
        s.last[i] = wt;
        el.style.fontWeight = String(wt);
        el.style.color = `color-mix(in srgb, #ff9505 ${Math.round(clamp((v - 0.2) / 0.45) * 100)}%, #fff)`;
      });
    },
    { enabled: !prefersReducedMotion() },
  );

  let n = 0;
  return (
    <h1 ref={ref} className={`m-0 ${className}`} style={{ fontWeight: min }}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {lines.map((line, li) => (
          <span key={line} className="block">
            {line.split(" ").map((word, wi) => (
              <Fragment key={wi}>
                {wi > 0 && " "}
                <span className="inline-block whitespace-nowrap">
                  {[...word].map((ch, ci) => (
                    <span
                      key={ci}
                      data-ch=""
                      className="wt-in inline-block"
                      style={{ animationDelay: `${0.1 + li * 0.12 + n++ * 0.012}s` }}
                    >
                      {ch}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
