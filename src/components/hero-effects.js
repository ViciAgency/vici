"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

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
