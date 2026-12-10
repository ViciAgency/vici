"use client";

// TEMPORARY: the moving parts of the five hero concepts in hero.js. Keep the
// one that is chosen, then delete the rest.

import { Fragment, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const yen = (n) => `¥${n.toLocaleString("en-US")}`;

// Runs `start` once the element is on screen; `start` returns a cleanup.
function useWhenVisible(ref, start) {
  const startRef = useRef(start);
  useEffect(() => {
    let stop = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stop) stop = startRef.current() ?? (() => {});
        if (!e.isIntersecting && stop) {
          stop();
          stop = null;
        }
      },
      { threshold: 0.3 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      stop?.();
    };
  }, [ref]);
}

/* ------------------------------------------------------------------------ */
/* 1 · Storefront: an example store on a phone, taking an order.             */
/* ------------------------------------------------------------------------ */

const STORE_ITEMS = [
  { name: "Shoyu ramen kit", price: 1800, icon: "bowl", tile: "bg-amber text-ink" },
  { name: "Winter curry", price: 1400, icon: "plate", tile: "bg-[#262626] text-soft-2" },
  { name: "Gyoza, 20 pieces", price: 2000, icon: "gyoza", tile: "bg-soft-2 text-ink" },
  { name: "Gift card", price: 5000, icon: "gift", tile: "bg-[#1c1c1c] text-amber" },
];

function DishIcon({ kind }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  return (
    <svg viewBox="0 0 48 48" className="h-[46%] w-[46%]" aria-hidden="true">
      {kind === "bowl" && (
        <g {...p}>
          <path d="M6 24h36a18 18 0 0 1-36 0Z" />
          <path d="M18 42h12" />
          <path d="M26 7l13 14M32 5l10 13" />
        </g>
      )}
      {kind === "plate" && (
        <g {...p}>
          <ellipse cx="24" cy="31" rx="19" ry="8" />
          <path d="M11 30c2-7 8-11 13-11s11 4 13 11" />
          <path d="M33 15l8-8" />
        </g>
      )}
      {kind === "gyoza" && (
        <g {...p}>
          <path d="M7 32c0-10 7.6-17 17-17s17 7 17 17Z" />
          <path d="M15 20l2.5 4M21 16.5l1 4.5M27 16.5l-1 4.5M33 20l-2.5 4" />
        </g>
      )}
      {kind === "gift" && (
        <g {...p}>
          <rect x="7" y="16" width="34" height="22" rx="3" />
          <path d="M24 16v22M7 25h34" />
          <path d="M24 16c-3-6-10-6-9-1 1 3 9 1 9 1Zm0 0c3-6 10-6 9-1-1 3-9 1-9 1Z" />
        </g>
      )}
    </svg>
  );
}

function BagIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
    </svg>
  );
}

// Steps: 0 empty cart, 1 ramen added, 2 curry added, 3 order comes in.
const STEP_MS = [1500, 1400, 1600, 4200];

export function Storefront() {
  const rootRef = useRef(null);
  const [step, setStep] = useState(0);

  useWhenVisible(rootRef, () => {
    if (prefersReducedMotion()) {
      setStep(3);
      return;
    }
    let s = 0;
    let timer = 0;
    const next = () => {
      timer = setTimeout(() => {
        s = (s + 1) % STEP_MS.length;
        setStep(s);
        next();
      }, STEP_MS[s]);
    };
    next();
    return () => clearTimeout(timer);
  });

  const inCart = STORE_ITEMS.slice(0, Math.min(step, 2));
  const count = inCart.length;
  const total = inCart.reduce((t, it) => t + it.price, 0);
  const pressed = step === 1 ? 0 : step === 2 ? 1 : -1;

  return (
    <div ref={rootRef} className="relative mx-auto w-[min(300px,78vw)]">
      {/* The owner's side: the order arriving. */}
      <div
        className={`absolute top-[16%] left-1/2 z-10 flex w-[264px] -translate-x-1/2 items-center gap-3 rounded-[18px] border border-line-3 bg-[#1a1a1a]/95 p-3 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.9)] backdrop-blur transition duration-700 lg:left-auto lg:right-[calc(100%-60px)] lg:translate-x-0 ${
          step === 3 ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
        }`}
        aria-hidden="true"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[11px] bg-amber text-ink">
          <BagIcon className="h-5 w-5" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-[13px] font-medium text-white">New order · {yen(3200)}</span>
          <span className="truncate text-[12px] text-dim-3">Pickup today at 18:30</span>
        </span>
        <span className="meta ml-auto self-start text-dim-2">now</span>
      </div>

      <div className="rounded-[48px] border border-line-3 bg-[#121212] p-[9px] shadow-[0_40px_120px_-30px_rgba(0,0,0,1)]">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[40px] bg-ink-3 text-white">
          <div className="absolute top-2.5 left-1/2 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
          <div className="flex h-full flex-col px-4 pt-12">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-semibold tracking-[-0.02em]">Your restaurant</span>
              <span className="relative">
                <BagIcon className="h-[22px] w-[22px]" />
                <span
                  className={`absolute -top-1.5 -right-1.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-amber px-1 text-[10px] font-semibold text-ink transition-[scale,opacity] duration-300 ${
                    count ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                >
                  {count}
                </span>
              </span>
            </div>
            <span className="mt-1 text-[11px] text-dim-3">Pickup and delivery · Open until 22:00</span>
            <div className="mt-4 flex gap-1.5 text-[11px]">
              {["All", "Ramen", "Curry", "Gifts"].map((c, i) => (
                <span
                  key={c}
                  className={`rounded-full px-3 py-1.5 ${i === 0 ? "bg-white text-ink" : "border border-line-2 text-soft"}`}
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-2.5 gap-y-4">
              {STORE_ITEMS.map((it, i) => (
                <div key={it.name} className="flex flex-col gap-1">
                  <div className={`relative grid aspect-square place-items-center rounded-[14px] ${it.tile}`}>
                    <DishIcon kind={it.icon} />
                    <span
                      className={`absolute right-1.5 bottom-1.5 grid h-7 w-7 place-items-center rounded-full text-[16px] leading-none transition-[scale,background-color,color] duration-300 ${
                        pressed === i ? "scale-125 bg-white text-ink" : "bg-ink text-white"
                      }`}
                    >
                      {inCart.includes(it) ? "✓" : "+"}
                    </span>
                  </div>
                  <span className="mt-1 text-[12px] leading-tight">{it.name}</span>
                  <span className="font-mono text-[11px] text-dim-3">{yen(it.price)}</span>
                </div>
              ))}
            </div>
            <div
              className={`mt-auto mb-3 flex h-12 items-center justify-between rounded-full px-5 text-[13px] font-semibold transition-colors duration-500 ${
                count ? "bg-amber text-ink" : "border border-line-2 text-dim-2"
              }`}
            >
              <span>{count ? `Checkout · ${count} item${count > 1 ? "s" : ""}` : "Your cart is empty"}</span>
              <span className="font-mono">{yen(total)}</span>
            </div>
          </div>
        </div>
      </div>
      <p className="meta mt-4 mb-0 text-center text-dim-2">Example store</p>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* 2 · Ticket machine: our services as the buttons of a 食券機.              */
/* ------------------------------------------------------------------------ */

export function TicketMachine({ tickets }) {
  const rootRef = useRef(null);
  const ticketRef = useRef(null);
  const [sel, setSel] = useState(null);

  useWhenVisible(rootRef, () => {
    const t = setTimeout(() => setSel((s) => s ?? 0), 700);
    return () => clearTimeout(t);
  });

  // Feed the ticket out of the slot in small steps, like a printer.
  useEffect(() => {
    if (sel === null || prefersReducedMotion()) return;
    ticketRef.current?.animate(
      [{ transform: "translateY(-102%)" }, { transform: "translateY(0)" }],
      { duration: 1100, easing: "steps(10, end)", fill: "both" },
    );
  }, [sel]);

  const t = sel === null ? null : tickets[sel];

  return (
    <div
      ref={rootRef}
      className="rounded-[28px] border border-line-2 bg-[linear-gradient(180deg,#191919,#0e0e0e)] p-[clamp(14px,1.8vw,22px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_40px_100px_-30px_rgba(0,0,0,1)]"
    >
      <div className="mb-3.5 flex items-center justify-between rounded-[12px] border border-line bg-black px-4 py-3">
        <span className="font-mono text-[13px] text-amber [text-shadow:0_0_10px_rgba(255,149,5,0.55)]">
          食券 · Choose a ticket
        </span>
        <span className="meta flex items-center gap-2 text-dim-3">
          <span className="pulse-dot h-2 w-2 rounded-full bg-amber" />
          Open
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {tickets.map((k, i) => {
          const lit = sel === i;
          return (
            <button
              key={k.name}
              type="button"
              onClick={() => setSel(i)}
              aria-pressed={lit}
              className={`flex min-h-[96px] cursor-pointer flex-col justify-between gap-3 rounded-[12px] border p-3.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_3px_0_#050505] transition-[translate,box-shadow,border-color,background-color] duration-150 active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_0_#050505] ${
                k.start
                  ? "border-amber bg-amber text-ink"
                  : `bg-[#1b1b1b] text-white ${lit ? "border-white" : "border-line-3 hover:border-dim-1"}`
              }`}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-[15px] leading-[1.2] font-medium">{k.name}</span>
                <span
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-[background-color,box-shadow] duration-300 ${
                    lit
                      ? k.start
                        ? "bg-white shadow-[0_0_10px_#fff]"
                        : "bg-amber shadow-[0_0_10px_#ff9505]"
                      : k.start
                        ? "bg-ink/25"
                        : "bg-line-3"
                  }`}
                />
              </span>
              <span className={`font-mono text-[13px] ${k.start ? "text-ink/75" : "text-soft"}`}>{k.price}</span>
            </button>
          );
        })}
      </div>

      {/* Ticket tray: the ticket feeds down out of the slot. */}
      <div className="mt-3.5 rounded-[14px] border border-line bg-black/70 px-4 pt-3 pb-4">
        <div className="mx-auto h-2 w-[86%] rounded-full border border-line bg-black shadow-[inset_0_2px_4px_rgba(0,0,0,1)]" />
        <div className="mx-auto h-[148px] w-[80%] overflow-hidden">
          {t && (
            <div
              key={sel}
              ref={ticketRef}
              className="bg-[#f3f0e8] px-4 pt-3 pb-4 font-mono text-[11px] text-black/55 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            >
              <div className="flex justify-between">
                <span>VICI · 食券</span>
                <span>No. {String(sel + 1).padStart(4, "0")}</span>
              </div>
              <div className="mt-2 border-t border-dashed border-black/30 pt-2 font-sans text-[16px] font-semibold tracking-[-0.02em] text-ink">
                {t.name}
              </div>
              <div className="text-[13px] text-ink">{t.price}</div>
              <a
                href={t.href}
                className="mt-3 inline-block border-b border-ink font-sans text-[13px] font-medium text-ink"
              >
                {t.cta} <span aria-hidden="true">→</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* 3 · Store check: the hero is the free store check form.                   */
/* ------------------------------------------------------------------------ */

// Copies the link into the contact form and scrolls there, so the visitor
// only adds their name and email. (The contact form doesn't send yet.)
export function StoreCheckForm() {
  const onSubmit = (e) => {
    e.preventDefault();
    let url = String(new FormData(e.currentTarget).get("store") ?? "").trim();
    if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
    const form = document.querySelector("#contact form");
    const website = form?.querySelector('[name="website"]');
    const message = form?.querySelector('[name="message"]');
    if (website && url) website.value = url;
    if (message && !message.value) message.value = "A free store check, please.";
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => form?.querySelector('[name="name"]')?.focus({ preventScroll: true }), 800);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto flex w-full max-w-[660px] flex-col gap-1.5 rounded-[30px] border border-line-3 bg-ink-2 p-1.5 transition-colors focus-within:border-dim-3 sm:flex-row sm:rounded-full"
    >
      <label htmlFor="hero-store" className="sr-only">
        Your store link
      </label>
      <input
        id="hero-store"
        name="store"
        type="text"
        inputMode="url"
        autoComplete="url"
        placeholder="Your store link"
        className="min-h-14 min-w-0 flex-1 bg-transparent px-6 text-[17px] text-white outline-none placeholder:text-dim-2"
      />
      <button
        type="submit"
        className="btn-primary inline-flex min-h-14 cursor-pointer items-center justify-center gap-3 rounded-full px-[26px] font-medium whitespace-nowrap"
      >
        Get a free store check <span className="arr" aria-hidden="true">→</span>
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------------ */
/* 4 · Index: the kinds of business we work with, one lit at a time.         */
/* ------------------------------------------------------------------------ */

export function BusinessList({ items }) {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(null);

  useWhenVisible(rootRef, () => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), 1400);
    return () => clearInterval(t);
  });

  const on = hover ?? active;
  return (
    <ul
      ref={rootRef}
      className="m-0 list-none p-0 text-[length:clamp(40px,6.6vw,120px)] leading-[0.98] font-semibold tracking-[-0.055em]"
    >
      {items.map((k, i) => (
        <Fragment key={k}>
          <li
            className={`inline whitespace-nowrap transition-colors duration-500 ${i === on ? "text-white" : "text-[#2e2e2e]"}`}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
          >
            {k}
            {i < items.length - 1 && <span className="text-[#2e2e2e]">{" /"}</span>}
          </li>{" "}
        </Fragment>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------------ */
/* 5 · Noren: a shop curtain with our name, which sways as you pass.         */
/* ------------------------------------------------------------------------ */

export function Noren({ letters }) {
  const panels = useRef([]);
  const state = useRef(letters.map(() => ({ a: 0, v: 0 })));
  const raf = useRef(0);

  const loop = () => {
    let moving = false;
    state.current.forEach((s, i) => {
      // A damped spring pulls each panel back to hanging straight.
      s.v += -0.045 * s.a - 0.07 * s.v;
      s.a += s.v;
      if (Math.abs(s.a) > 0.01 || Math.abs(s.v) > 0.01) moving = true;
      const el = panels.current[i];
      if (el) el.style.transform = `rotate(${s.a}deg) skewX(${s.a * -0.6}deg)`;
    });
    raf.current = moving ? requestAnimationFrame(loop) : 0;
  };

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const push = (i) => (e) => {
    if (prefersReducedMotion()) return;
    const s = state.current[i];
    s.v += Math.max(-1.2, Math.min(1.2, -e.movementX * 0.06));
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  };

  return (
    <div aria-hidden="true">
      <div className="h-[7px] rounded-full bg-[#2a2a2a] shadow-[0_2px_0_#050505]" />
      <div className="flex gap-[clamp(4px,0.5vw,8px)]">
        {letters.map((l, i) => (
          <div
            key={i}
            ref={(el) => {
              panels.current[i] = el;
            }}
            onPointerMove={push(i)}
            className="relative flex h-[clamp(180px,26vw,380px)] flex-1 origin-top items-center justify-center overflow-hidden rounded-b-[4px] bg-amber"
          >
            <span className="absolute inset-x-0 top-0 h-[clamp(10px,1.2vw,18px)] bg-[#e88600]" />
            <span className="font-display text-[length:clamp(84px,15vw,260px)] leading-none font-bold text-ink">
              {l}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
