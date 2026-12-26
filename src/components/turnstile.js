"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Cloudflare Turnstile, a bot check that most visitors never see: it only
// shows a small box when Cloudflare isn't sure (appearance "interaction-only").
// It adds a hidden field, cf-turnstile-response, to the form it sits in, and
// the action in src/app/actions.js checks that token with Cloudflare before
// sending any email. Each token works once, so the widget gets a new one
// whenever resetKey changes (after every submit).
export default function Turnstile({ resetKey }) {
  const box = useRef(null);
  const widget = useRef(null);
  const [loaded, setLoaded] = useState(
    () => typeof window !== "undefined" && Boolean(window.turnstile),
  );

  useEffect(() => {
    if (!loaded || !siteKey || widget.current !== null) return;
    widget.current = window.turnstile.render(box.current, {
      sitekey: siteKey,
      theme: "dark",
      appearance: "interaction-only",
    });
    return () => {
      window.turnstile.remove(widget.current);
      widget.current = null;
    };
  }, [loaded]);

  useEffect(() => {
    if (resetKey && widget.current !== null) window.turnstile.reset(widget.current);
  }, [resetKey]);

  if (!siteKey) return null;
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setLoaded(true)}
      />
      {/* 20px above and below the box, but only when it shows. While it's empty,
          its two margins fold into one, and -mt-5 takes that one back. */}
      <div className="-mt-5 flow-root">
        <div ref={box} className="my-5 leading-0" />
      </div>
    </>
  );
}
