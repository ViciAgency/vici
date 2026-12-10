"use client";

import { useEffect, useRef, useState } from "react";
import { conversation } from "@/content/site";

// "How it works": a same-day update told as a chat. The messages appear one
// by one once the chat scrolls into view.
export default function Conversation() {
  const chatRef = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(chatRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="process" className="border-t border-line bg-ink text-white">
      <div className="wrap section-y grid gap-14 lg:grid-cols-2">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h2">How it&nbsp;works</h2>
          <p className="m-0 max-w-[420px] text-base leading-normal text-soft">
            For a small change, just send us a&nbsp;message.
            <br />
            We keep meetings to a&nbsp;minimum.
          </p>
        </div>

        <div
          ref={chatRef}
          className="mx-auto flex w-full max-w-[460px] flex-col gap-3 rounded-[28px] border border-line bg-ink-2 p-5"
        >
          <div className="meta mb-2 text-center text-dim-2">Today</div>
          {conversation.map((m, i) => {
            const us = m.from === "us";
            return (
              <div
                key={i}
                className={`flex items-end gap-2 transition-all duration-500 ${us ? "flex-row-reverse" : ""} ${
                  seen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: `${i * 0.55}s` }}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${
                    us ? "rounded-br-sm bg-white text-ink" : "rounded-bl-sm bg-ink-3 text-soft-2"
                  }`}
                >
                  {m.text}
                </div>
                <span className="meta text-[10px] text-dim-1">{m.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
