"use client";

import { useEffect, useState } from "react";

// The header element. On phones it sticks to the top: it slides away while
// you scroll down and comes back as soon as you scroll up, so "Let's talk"
// and the menu are always one small scroll away. From tablets up it stays
// where it is, at the top of the page.
export default function ScrollHeader({ className = "", children }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (y < 80) setHidden(false);
      else if (y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-hidden={hidden}
      data-scrolled={scrolled}
      // Tabbing to a link in the header brings it back into view.
      onFocusCapture={() => setHidden(false)}
      className={`sticky top-0 z-30 border-b border-transparent transition-[translate,border-color] duration-300 data-[hidden=true]:-translate-y-full data-[scrolled=true]:border-line motion-reduce:transition-none md:relative md:z-[2] md:border-b-0 md:data-[hidden=true]:translate-y-0 ${className}`}
    >
      {children}
    </header>
  );
}
