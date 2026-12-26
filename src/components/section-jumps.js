"use client";

import { useEffect } from "react";

// The home page's links to its own sections are plain ones ("#pricing"): the
// browser scrolls there and takes the keyboard along. But Next.js doesn't notice
// those. After one, going to another page and pressing Back changed the address
// and not the page. So this tells Next.js about every jump.
export default function SectionJumps() {
  useEffect(() => {
    const tell = (e) => {
      // No state: a jump that Next.js doesn't know about.
      if (!e.state) history.replaceState(null, "", location.href);
    };
    addEventListener("popstate", tell);
    return () => removeEventListener("popstate", tell);
  }, []);

  return null;
}
