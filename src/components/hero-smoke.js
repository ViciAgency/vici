"use client";

import { useEffect, useRef } from "react";
import { useMouseEffects } from "@/lib/motion";

// Amber smoke behind the hero, drawn as dots like the VICI at the foot of the
// page: the more smoke, the bigger the dot. The cursor leaves it behind and
// stirs what's there, and a click blows it outwards.
//
// Made to be light: nothing loads until the cursor first moves over the hero,
// smoke-worker.js does all the work in a thread of its own, and it stops once
// the smoke is gone. Phones, tablets, computers that can't keep up, old browsers
// and people who prefer reduced motion get the hero without smoke.
//
// Goes in a positioned box, before its content.
export default function HeroSmoke() {
  const boxRef = useRef(null);
  const wanted = useMouseEffects();

  useEffect(() => {
    if (!wanted || !HTMLCanvasElement.prototype.transferControlToOffscreen) return;
    const box = boxRef.current;
    const hero = box.parentElement;
    let worker = null;
    let from = null; // where the cursor was
    let moved = true; // the text may be somewhere else than the worker thinks

    // Where the text and the buttons are, so the smoke can stay clear of them.
    const layout = () => {
      const { left, top, width: w, height: h } = hero.getBoundingClientRect();
      const place = (r) => [r.left - left, r.top - top, r.right - left, r.bottom - top];
      const text = [];
      const walk = document.createTreeWalker(hero, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walk.nextNode()) {
        range.selectNodeContents(walk.currentNode);
        text.push(...[...range.getClientRects()].map(place));
      }
      const buttons = [...hero.querySelectorAll(".btn-primary, .btn-outline")].map((b) =>
        place(b.getBoundingClientRect()),
      );
      // Sharp, but not more pixels than needed on very large screens.
      const scale = Math.min(devicePixelRatio || 1, 2, 3200 / w);
      return { w, h, scale, text, buttons };
    };

    const send = (job) => {
      if (!worker) {
        const canvas = document.createElement("canvas");
        canvas.className = "block h-full w-full";
        box.replaceChildren(canvas);
        const open = canvas.transferControlToOffscreen();
        worker = new Worker(new URL("./smoke-worker.js", import.meta.url), { type: "module" });
        worker.onmessage = worker.onerror = stop;
        worker.postMessage({ open }, [open]);
      }
      if (moved) worker.postMessage({ lay: layout() });
      moved = false;
      worker.postMessage(job);
    };

    const spot = (e) => {
      const { left, top } = hero.getBoundingClientRect();
      return [e.clientX - left, e.clientY - top];
    };
    const move = (e) => {
      const to = e.pointerType === "mouse" && !e.target.closest("a") ? spot(e) : null;
      if (from && to) send({ move: [from, to] });
      from = to;
    };
    const leave = () => {
      from = null;
    };
    const down = (e) => {
      if (e.pointerType === "mouse" && !e.target.closest("a")) send({ burst: spot(e) });
    };

    const resize = new ResizeObserver(() => {
      moved = true;
    });
    resize.observe(hero);
    document.fonts.ready.then(() => {
      moved = true;
    });
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    hero.addEventListener("pointerdown", down);
    const stop = () => {
      resize.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.removeEventListener("pointerdown", down);
      worker?.terminate();
      box.replaceChildren();
    };
    return stop;
  }, [wanted]);

  return <div ref={boxRef} aria-hidden="true" className="absolute inset-0" />;
}
