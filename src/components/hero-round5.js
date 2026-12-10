"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, prefersReducedMotion, useFrameWhileVisible, usePointer } from "@/lib/motion";
import { localPointer, useFitCanvas } from "@/components/hero-anim";

// Interactive pieces for the hero concepts (round 5). Each one only animates
// while it is on screen, and stays still for people who ask for reduced motion.

/* ------------------------------------------------------------------ */
/* Heat: a WebGL glow rising from the bottom edge; the cursor stirs it */
/* ------------------------------------------------------------------ */

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

// Warped noise drifting upwards, coloured from ink through ember to amber.
// Everything is measured in units of the glow's height, so the pattern keeps
// its size on any screen.
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float uGlow;
uniform float uTime;
uniform vec2 uMouse;
uniform float uStir;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = gl_FragCoord.xy / uGlow;

  // The cursor twists the field around itself, harder while it moves.
  vec2 m = uMouse / uGlow;
  vec2 d = p - m;
  float near = exp(-dot(d, d) * 9.0);
  float turn = near * uStir * 2.4;
  p = m + mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * d;

  float t = uTime;
  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, -t * 0.09)), fbm(p * 1.3 + vec2(5.2, -t * 0.12)));
  float f = fbm(p * 1.9 + q * 2.0 + vec2(t * 0.015, -t * 0.2));

  // Hottest along the bottom edge; the noise makes the top of the glow
  // lick upwards.
  float y = p.y - (f - 0.5) * 0.7;
  float heat = (1.0 - smoothstep(-0.15, 1.0, y)) * (0.12 + f * 0.95);
  heat += near * uStir * 0.3 * f;

  vec3 col = vec3(0.039);
  col = mix(col, vec3(0.30, 0.06, 0.0), smoothstep(0.06, 0.40, heat));
  col = mix(col, vec3(1.0, 0.584, 0.02), smoothstep(0.40, 0.88, heat));
  col = mix(col, vec3(1.0, 0.87, 0.68), smoothstep(0.92, 1.25, heat) * 0.5);

  // Fine grain, mostly where it's warm, so the ink above stays clean.
  float g = hash(floor(gl_FragCoord.xy)) - 0.5;
  col += g * (0.012 + 0.05 * smoothstep(0.05, 0.6, heat));
  gl_FragColor = vec4(col, 1.0);
}`;

export function Heat() {
  const ref = useRef(null);
  const pointer = usePointer();
  const st = useRef({ gl: null, u: {}, t0: 0, m: null, last: null, stir: 0 });
  const size = useRef({ w: 0, h: 0, dpr: 1 });

  const draw = (now) => {
    const s = st.current;
    const gl = s.gl;
    const { w, h, dpr } = size.current;
    if (!gl || !w) return;
    const cv = ref.current;

    // Follow the cursor loosely; stirring grows with its speed and dies down
    // when it stops.
    const lp = localPointer(pointer, cv);
    if (lp && lp.x >= 0 && lp.x <= w && lp.y >= 0 && lp.y <= h) {
      if (!s.m) s.m = { ...lp };
      if (s.last) s.stir = Math.min(1, s.stir + Math.hypot(lp.x - s.last.x, lp.y - s.last.y) * 0.004);
      s.last = lp;
      s.m.x += (lp.x - s.m.x) * 0.15;
      s.m.y += (lp.y - s.m.y) * 0.15;
    } else {
      s.last = null;
    }
    s.stir *= 0.965;
    const m = s.m ?? { x: w * 0.7, y: h };

    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform1f(s.u.glow, Math.min(h * 0.5, 440) * dpr);
    gl.uniform1f(s.u.time, (now - s.t0) / 1000);
    gl.uniform2f(s.u.mouse, m.x * dpr, (h - m.y) * dpr);
    gl.uniform1f(s.u.stir, s.stir);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    cv.style.opacity = "1";
  };

  // The glow is soft, so it's drawn at a reduced resolution and scaled up.
  useFitCanvas(ref, 0.75, (fit) => {
    size.current = fit;
    if (prefersReducedMotion()) draw(performance.now());
  });

  useEffect(() => {
    const cv = ref.current;
    const gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return; // The CSS glow underneath stays visible.
    const shader = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    // One triangle that covers the whole canvas.
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const s = st.current;
    s.gl = gl;
    s.u = {
      glow: gl.getUniformLocation(prog, "uGlow"),
      time: gl.getUniformLocation(prog, "uTime"),
      mouse: gl.getUniformLocation(prog, "uMouse"),
      stir: gl.getUniformLocation(prog, "uStir"),
    };
    // Start part-way in, so the flow is already moving on the first frame.
    s.t0 = performance.now() - 30000;
    if (prefersReducedMotion()) draw(performance.now());
    return () => {
      s.gl = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrameWhileVisible(ref, draw, { enabled: !prefersReducedMotion() });

  return (
    <div aria-hidden="true" className="heat-fallback absolute inset-0">
      <canvas
        ref={ref}
        className="absolute inset-0 block h-full w-full opacity-0 transition-opacity duration-[1.6s]"
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Full stop: scrolling grows the headline's full stop over the screen */
/* ------------------------------------------------------------------ */

// `children` is the first screen; it must contain an element with
// `data-dot`. `cover` is what shows on the amber once the dot has grown.
// Anything in `cover` marked `data-cta` can't be focused until it shows.
export function FullStop({ children, cover }) {
  const root = useRef(null);
  const pin = useRef(null);
  const page = useRef(null);
  const sheet = useRef(null);
  const inner = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const cta = inner.current.querySelector("[data-cta]");
    let raf = 0;

    const update = () => {
      raf = 0;
      const dot = pin.current.querySelector("[data-dot]");
      const box = pin.current.getBoundingClientRect();
      const d = dot.getBoundingClientRect();
      const x = d.left - box.left + d.width / 2;
      const y = d.top - box.top + d.height / 2;
      const r0 = d.width / 2 + 0.5;
      const far = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y)) + 2;

      // 0 when the section reaches the top of the screen, 1 when it unpins.
      const rect = root.current.getBoundingClientRect();
      const p = clamp(-rect.top / Math.max(1, rect.height - box.height));
      // The dot grows over the first 60%: slowly, then it floods.
      const g = clamp(p / 0.6);
      const e = 0.12 * g + 0.88 * g ** 3;

      sheet.current.style.clipPath =
        p > 0 ? `circle(${r0 + (far - r0) * e}px at ${x}px ${y}px)` : "circle(0px at 50% 50%)";
      page.current.style.transformOrigin = `${x}px ${y}px`;
      page.current.style.transform = `scale(${1 + 0.4 * e})`;

      // The line fades in once the amber covers the screen.
      const c = clamp((p - 0.56) / 0.2);
      inner.current.style.opacity = String(c);
      inner.current.style.transform = `translateY(${(1 - c) * 48}px)`;
      if (cta) cta.inert = c < 0.6;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    document.fonts.ready.then(queue);
    addEventListener("scroll", queue, { passive: true });
    const ro = new ResizeObserver(queue);
    ro.observe(pin.current);
    return () => {
      removeEventListener("scroll", queue);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className="relative bg-ink text-white motion-safe:h-[250svh]">
      <div
        ref={pin}
        className="relative overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh"
      >
        <div ref={page} className="h-full">
          {children}
        </div>
        <div
          ref={sheet}
          className="bg-amber text-ink motion-safe:absolute motion-safe:inset-0 motion-safe:[clip-path:circle(0px_at_50%_50%)]"
        >
          <div ref={inner} className="h-full">
            {cover}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Grid: hairlines that light up amber around the cursor              */
/* ------------------------------------------------------------------ */

// The gaps between the cells show this element's background, which carries
// a glow positioned under the cursor (see .lit-grid in globals.css).
export function LitGrid({ className = "", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
      el.dataset.lit = "";
    };
    const leave = () => delete el.dataset.lit;
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div ref={ref} className={`lit-grid ${className}`}>
      {children}
    </div>
  );
}

// Shows one line at a time, with a bar per line that fills while it shows.
// Pauses while the pointer is over it. Screen readers get the whole list.
export function Rotator({ items, interval = 3600 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setTimeout(() => setI((k) => (k + 1) % n), interval);
    return () => clearTimeout(id);
  }, [i, paused, n, interval]);

  const pad = (k) => String(k).padStart(2, "0");
  return (
    <div
      className="flex h-full flex-col justify-between gap-10"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div aria-hidden="true" className="flex items-center justify-between gap-4">
        <span className="meta text-dim-3 tabular-nums">
          {pad(i + 1)} / {pad(n)}
        </span>
        <span className="flex gap-1.5">
          {items.map((t, k) => (
            <span key={t} className="relative h-px w-6 overflow-hidden bg-line-3">
              <span
                key={k === i ? `on-${i}` : "off"}
                className={`absolute inset-0 origin-left bg-amber ${k === i ? "rotator-fill" : k < i ? "" : "scale-x-0"}`}
                style={{
                  animationDuration: `${interval}ms`,
                  animationPlayState: paused ? "paused" : "running",
                }}
              />
            </span>
          ))}
        </span>
      </div>
      <ul className="sr-only">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="grid">
        {items.map((t, k) => (
          <p
            key={t}
            className="m-0 text-[length:clamp(22px,1.9vw,30px)] leading-[1.15] tracking-[-0.02em] text-balance transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.2,0.75,0.15,1)] [grid-area:1/1]"
            style={{
              opacity: k === i ? 1 : 0,
              translate: k === i ? "0 0" : k === (i - 1 + n) % n ? "0 -0.6em" : "0 0.6em",
            }}
          >
            {t}
          </p>
        ))}
      </div>
    </div>
  );
}
