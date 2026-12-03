"use client";

import { useState } from "react";

const field =
  "border-0 border-b border-line-3 bg-transparent py-3 text-[17px] text-white outline-none placeholder:text-dim-1 focus:border-white";
const label = "flex flex-col gap-2 text-sm text-dim-4";

// TODO: this form does not send anything yet. It needs a Server Action plus
// an email service (or a form provider) before the site goes live.
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        <label className={label}>
          Your name
          <input name="name" type="text" placeholder="Taro Yamada" autoComplete="name" className={field} />
        </label>
        <label className={label}>
          Business
          <input name="business" type="text" placeholder="Your shop or company" autoComplete="organization" className={field} />
        </label>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        <label className={label}>
          Email
          <input name="email" type="email" placeholder="you@example.com" autoComplete="email" className={field} />
        </label>
        <label className={label}>
          Current website (optional)
          <input name="website" type="url" placeholder="https://" autoComplete="url" className={field} />
        </label>
      </div>
      <label className={label}>
        What do you need?
        <textarea
          name="message"
          rows={3}
          placeholder="A free audit, a new site, a fix…"
          className={`${field} resize-y`}
        />
      </label>
      <label className={label}>
        Best way to reply
        <select name="reply" className={`${field} appearance-none`}>
          {["Email", "Phone", "WhatsApp", "LINE"].map((o) => (
            <option key={o} className="text-black">
              {o}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="btn-light inline-flex min-h-14 cursor-pointer items-center gap-3 self-start rounded-full border-0 px-7 text-base font-medium"
      >
        {submitted ? "Preview only — not sent " : "Send message "}
        <span className="arr" aria-hidden="true">
          →
        </span>
      </button>
    </form>
  );
}
