"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendContactMessage } from "@/app/actions";
import { contact } from "@/content/site";
import { maxLengths, replyOptions } from "@/lib/contact";

const field =
  "border-0 border-b border-line-3 bg-transparent py-3 text-[17px] text-white outline-none placeholder:text-dim-1 focus:border-white";
const label = "flex flex-col gap-2 text-sm text-dim-4";

// Shown under the button when the action returns an error.
const errors = {
  missing: <>Please fill in every field except the store&nbsp;link.</>,
  email: <>Please check your email&nbsp;address.</>,
  send: (
    <>
      Your message wasn&apos;t sent. Please try again, or email us at{" "}
      <a href={`mailto:${contact.email}`} className="link-underline border-b border-dim-1 text-white">
        {contact.email}
      </a>
      .
    </>
  ),
};

// Sends through the action in src/app/actions.js, which emails us with Resend.
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, null);
  // React clears the form after each submit by resetting every field to its
  // defaultValue. After an error the defaultValues are what they typed, so
  // nothing is lost.
  const typed = state?.status === "error" ? state.fields : {};

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        <label className={label}>
          Your name
          <input
            name="name"
            type="text"
            placeholder="Taro Yamada"
            autoComplete="name"
            required
            maxLength={maxLengths.name}
            defaultValue={typed.name}
            className={field}
          />
        </label>
        <label className={label}>
          Business
          <input
            name="business"
            type="text"
            placeholder="Your shop or company"
            autoComplete="organization"
            required
            maxLength={maxLengths.business}
            defaultValue={typed.business}
            className={field}
          />
        </label>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        <label className={label}>
          Email
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            maxLength={maxLengths.email}
            defaultValue={typed.email}
            className={field}
          />
        </label>
        <label className={label}>
          Store link (optional)
          {/* Text, not type="url", which would turn down a link typed without https://. */}
          <input
            name="website"
            type="text"
            inputMode="url"
            placeholder="https://"
            autoComplete="url"
            maxLength={maxLengths.website}
            defaultValue={typed.website}
            className={field}
          />
        </label>
      </div>
      <label className={label}>
        What do you need?
        <textarea
          name="message"
          rows={3}
          placeholder="A free store check, a new store, a fix…"
          required
          maxLength={maxLengths.message}
          defaultValue={typed.message}
          className={`${field} resize-y`}
        />
      </label>
      <label className={label}>
        Best way to reply
        {/* A select only picks up a new defaultValue when it mounts, so the key
            mounts a new one whenever the choice they sent changes. */}
        <select
          key={typed.reply}
          name="reply"
          defaultValue={typed.reply}
          className={`${field} appearance-none`}
        >
          {replyOptions.map((o) => (
            <option key={o} className="text-black">
              {o}
            </option>
          ))}
        </select>
      </label>
      {/* Hidden from people. Bots fill it in, and then the action drops the
          message. */}
      <div hidden>
        <label>
          Leave this empty
          <input name="botcheck" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-col items-start">
        <button
          type="submit"
          disabled={pending}
          className="btn-light inline-flex min-h-14 cursor-pointer items-center gap-3 rounded-full border-0 px-7 text-base font-medium disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            "Sending…"
          ) : (
            <>
              Send message{" "}
              <span className="arr" aria-hidden="true">
                →
              </span>
            </>
          )}
        </button>
        {/* Always rendered, so screen readers announce what appears in it. */}
        <p
          aria-live="polite"
          className={`m-0 max-w-[460px] text-[15px] leading-normal ${state ? "mt-4" : ""} ${state?.status === "error" ? "text-amber" : "text-white"}`}
        >
          {state?.status === "sent" && <>Thanks, your message was sent. We&apos;ve emailed you a&nbsp;confirmation.</>}
          {state?.status === "error" && errors[state.error]}
        </p>
        {/* Japan's privacy law asks us to say why we collect details before
            people send them. */}
        <p className="m-0 mt-5 max-w-[460px] text-sm leading-normal text-dim-4">
          We only use your details to reply to you. See our{" "}
          <Link href="/privacy" className="link-underline border-b border-dim-1 text-soft">
            privacy&nbsp;policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
