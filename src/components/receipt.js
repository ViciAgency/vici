"use client";

import { useEffect, useRef, useState } from "react";

const TAX_RATE = 0.1; // Japanese consumption tax
const PRINT_SECONDS = 2.4;

const yen = (n) => `¥${n.toLocaleString("en-US")}`;
const toNumber = (price) => Number(price.replace(/[^\d]/g, ""));

// Torn bottom edge: a zigzag clip-path across the paper's width.
const TORN = (() => {
  const teeth = 24;
  const depth = 7;
  const pts = ["0 0", "100% 0"];
  for (let i = teeth; i >= 0; i--) {
    const y = i % 2 === 0 ? `calc(100% - ${depth}px)` : "100%";
    pts.push(`${((i / teeth) * 100).toFixed(3)}% ${y}`);
  }
  return `polygon(${pts.join(",")})`;
})();

// Bar widths (px) for the decorative barcode.
const BARS = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 1, 2];

function Rule() {
  return <div className="my-3 border-t border-dashed border-black/30" />;
}

function Row({ label, value, strong }) {
  return (
    <div className={`flex justify-between gap-4 ${strong ? "text-base font-bold" : ""}`}>
      <span>{label}</span>
      <span className="whitespace-nowrap">{value}</span>
    </div>
  );
}

function Small({ children, className = "" }) {
  return <div className={`pl-3 text-black/60 ${className}`}>· {children}</div>;
}

function Label({ children }) {
  return <div className="text-[11px] tracking-wider text-black/55 uppercase">{children}</div>;
}

// An example quote printed as a till receipt. It prints out of a slot the
// first time it scrolls into view, then an "Example" stamp lands on it.
// `project` is a pricing card ({ name, price, was, features });
// `notIncluded` is a list of strings.
export default function Receipt({ project, notIncluded }) {
  const boxRef = useRef(null);
  const dateRef = useRef(null);
  const [printed, setPrinted] = useState(false);

  useEffect(() => {
    dateRef.current.textContent = new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Tokyo",
    }).format(new Date());

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPrinted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  const price = toNumber(project.price);
  const listPrice = project.was ? toNumber(project.was) : price;
  const discount = listPrice - price;
  const tax = Math.round(price * TAX_RATE);
  const total = price + tax;
  const firstHalf = Math.ceil(total / 2);

  return (
    <div ref={boxRef} className="mx-auto w-full max-w-[420px]">
      {/* The printer slot the paper comes out of. */}
      <div className="relative z-[1] h-4 rounded-full border border-line-2 bg-ink-3 shadow-[inset_0_3px_6px_rgba(0,0,0,0.9)]" />
      <div className="-mt-2 overflow-hidden px-4 pb-12">
        <div
          style={{
            transform: printed ? "translateY(0)" : "translateY(-101%)",
            transition: `transform ${PRINT_SECONDS}s steps(18, end) 0.2s`,
            filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.55))",
          }}
        >
          <div
            className="relative bg-[#f4f1ec] px-6 pt-8 pb-10 font-mono text-[13px] leading-[1.7] text-ink"
            style={{ clipPath: TORN }}
          >
            <div className="text-center">
              <div className="font-display text-[28px] leading-none font-bold tracking-[-0.02em]">VICI</div>
              <div className="mt-2 text-[11px] tracking-[0.2em] text-black/55 uppercase">
                Shopify agency · Tokyo
              </div>
              <div className="text-[11px] text-black/55">viciagency.jp</div>
            </div>

            <Rule />
            <div className="flex justify-between gap-4">
              <Label>Example quote · No. 0001</Label>
              <span ref={dateRef} className="text-[11px] text-black/55" />
            </div>
            <Rule />

            <Row label={project.name} value={yen(listPrice)} />
            {/* Phones skip the feature list: the card above already shows it. */}
            {project.features.map((f) => (
              <Small key={f} className="hidden md:block">
                {f}
              </Small>
            ))}
            {discount > 0 && (
              <div className="mt-2">
                <Row
                  label={`Launch discount (${Math.round((discount / listPrice) * 100)}%)`}
                  value={`−${yen(discount)}`}
                />
              </div>
            )}

            <Rule />
            <Row label="Subtotal" value={yen(price)} />
            <Row label={`Tax (${TAX_RATE * 100}%)`} value={yen(tax)} />
            <Rule />
            <Row label="Total" value={yen(total)} strong />
            <Rule />

            <Label>When you pay</Label>
            <Row label="When we start (50%)" value={yen(firstHalf)} />
            <Row label="At launch (50%)" value={yen(total - firstHalf)} />
            <Rule />

            <Label>Not included</Label>
            {notIncluded.map((x) => (
              <Small key={x}>{x}</Small>
            ))}
            <Rule />

            <div className="text-center font-bold">This price won&apos;t change.</div>
            {/* Decoration only, so phones skip it to keep the receipt short. */}
            <div className="mt-5 hidden h-11 justify-center gap-[2px] md:flex" aria-hidden="true">
              {BARS.map((w, i) => (
                <span key={i} className="h-full bg-ink" style={{ width: w }} />
              ))}
            </div>
            <div className="mt-1.5 hidden text-center text-[10px] tracking-[0.3em] text-black/50 md:block">
              0001 · THANK YOU
            </div>

            {/* "Example" stamp, lands once the paper has printed. It sits in the
                empty corner by the header, clear of the prices. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-2 border-2 border-amber px-2 py-0.5 font-mono text-[11px] font-bold tracking-[0.2em] text-amber uppercase mix-blend-multiply md:right-4 md:px-3 md:py-1 md:text-sm md:tracking-[0.25em]"
              style={{
                opacity: printed ? 0.9 : 0,
                transform: `rotate(-14deg) scale(${printed ? 1 : 1.8})`,
                transition: `opacity 0.15s ${PRINT_SECONDS + 0.4}s, transform 0.35s cubic-bezier(.3,1.6,.5,1) ${PRINT_SECONDS + 0.4}s`,
              }}
            >
              Example
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
