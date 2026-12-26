"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef } from "react";
import { sendContactMessage } from "@/app/actions";
import Turnstile from "@/components/turnstile";
import { contact } from "@/content/site";
import { maxLengths, replyOptions } from "@/lib/contact";

// Shown under the field they're about, when the action turns it down.
const fieldErrors = {
  name: <>Please add your&nbsp;name.</>,
  email: <>Please check your email&nbsp;address.</>,
  phone: <>Please add a phone number, or choose Email as the best way to&nbsp;reply.</>,
  message: <>Please tell us what you&nbsp;need.</>,
};

// Shown under the button, when nothing is wrong with the fields.
const sendErrors = {
  botcheck: <>We couldn&apos;t check that you&apos;re not a bot. Please try&nbsp;again.</>,
  send: (
    <>
      Your message wasn&apos;t sent. Please try again, or email us at{" "}
      <a
        href={`mailto:${contact.email}`}
        className="link-underline border-b border-dim-1 text-white"
      >
        {contact.email}
      </a>
      .
    </>
  ),
};

// A field with its label. If the action turns it down, the reason shows under
// it and is linked to it, so screen readers read both together.
function Field({ as: Tag = "input", label, name, state, className = "", ...props }) {
  const id = useId();
  const control = useRef(null);
  const handled = useRef(null);
  const error = state?.error === name ? fieldErrors[name] : null;

  // Takes people to the field they need to fix, like the browser does when a
  // required one is empty. Not every phone scrolls there by itself. Once per
  // answer: Next.js keeps the page when people leave it and runs this again
  // when they come back, and then it shouldn't jump to an old error.
  useEffect(() => {
    if (!error || handled.current === state) return;
    handled.current = state;
    control.current.focus({ preventScroll: true });
    control.current.scrollIntoView({ block: "nearest" });
  }, [state, error]);

  return (
    <div>
      <label className="flex flex-col gap-2 text-sm text-dim-4">
        {label}
        <Tag
          ref={control}
          name={name}
          maxLength={maxLengths[name]}
          // React clears the form after each submit by resetting every field to
          // its defaultValue. After an error that's what they typed, so nothing
          // is lost.
          defaultValue={state?.fields?.[name]}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? id : undefined}
          // The line under a field turns amber and gets thicker while you're in
          // it, and stays amber when something is wrong. The scroll margin leaves
          // room for the label above (and the header, on phones) and the error below.
          className={`scroll-my-32 border-0 border-b border-dim-1 bg-transparent py-3 text-[17px] text-white outline-hidden transition-[border-color,box-shadow] placeholder:text-[#7a7a7a] focus:border-amber focus:shadow-[0_1px_0_var(--color-amber)] aria-invalid:border-amber ${className}`}
          {...props}
        />
      </label>
      {error && (
        <p id={id} className="m-0 mt-2.5 text-[15px] leading-normal text-amber">
          {error}
        </p>
      )}
    </div>
  );
}

// Sends through the action in src/app/actions.js, which emails us with Resend.
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, null);
  // After an error, the choice they sent.
  const reply = state?.fields?.reply || replyOptions[0];

  return (
    <form
      action={formAction}
      // Stops a second send while the first one is on its way.
      onSubmit={(e) => pending && e.preventDefault()}
      className="flex flex-col gap-5"
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        <Field
          label="Your name"
          name="name"
          state={state}
          type="text"
          placeholder="Taro Yamada"
          autoComplete="name"
          required
        />
        <Field
          label="Email"
          name="email"
          state={state}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        {/* Needed only if they choose Phone or WhatsApp below; the action
            checks that. Text, so any country's format goes through. */}
        <Field
          label="Phone (optional)"
          name="phone"
          state={state}
          type="tel"
          placeholder="+81 90 1234 5678"
          autoComplete="tel"
        />
        {/* Text, not type="url", which would turn down a link typed without https://. */}
        <Field
          label="Website (optional)"
          name="website"
          state={state}
          type="text"
          inputMode="url"
          placeholder="https://"
          autoComplete="url"
        />
      </div>
      <Field
        as="textarea"
        label="What do you need?"
        name="message"
        state={state}
        rows={3}
        placeholder="A new website, a redesign, a few fixes…"
        required
        className="resize-y"
      />
      {/* Three pills instead of a dropdown, so all the choices show. Each is a
          real radio button (hidden, but still focusable and announced), so
          keyboards and screen readers work as usual. The key mounts new ones
          when the choice they sent changes, so defaultChecked applies. */}
      <fieldset key={reply} className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-3 p-0 text-sm text-dim-4">Best way to reply</legend>
        <div className="flex flex-wrap gap-2">
          {replyOptions.map((o) => (
            <label key={o} className="cursor-pointer">
              <input
                type="radio"
                name="reply"
                value={o}
                defaultChecked={o === reply}
                className="peer sr-only"
              />
              {/* Selected: a white outline and a dot, like a radio button. Not
                  filled, so it doesn't look like the Send button below. */}
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-3 px-5 text-[15px] text-dim-4 transition-colors peer-checked:border-white peer-checked:text-white peer-checked:[&>.dot]:inline-block peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-amber hover:border-dim-3">
                <span aria-hidden="true" className="dot hidden size-1.5 rounded-full bg-white" />
                {o}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {/* Hidden from people. Bots fill it in, and then the action drops the
          message. */}
      <div hidden>
        <label>
          Leave this empty
          <input name="botcheck" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-col items-start">
        {/* The bot check. Most visitors never see it; when they do, it shows
            above the button. Inside this block, so the form's gap doesn't add
            space for it when it's empty. */}
        <Turnstile resetKey={state} />
        <button
          type="submit"
          // Not disabled: a button that switches off loses the keyboard, and
          // after an error people would have to find their way back to it.
          aria-disabled={pending}
          className="btn-light inline-flex min-h-14 cursor-pointer items-center gap-3 rounded-full border-0 px-7 text-base font-medium aria-disabled:cursor-wait aria-disabled:opacity-70"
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
          className={`m-0 mt-4 max-w-[460px] text-[15px] leading-normal empty:mt-0 ${state?.status === "error" ? "text-amber" : "text-white"}`}
        >
          {state?.status === "sent" && (
            <>Thanks, your message was sent. We&apos;ve emailed you a&nbsp;confirmation.</>
          )}
          {state?.status === "error" && sendErrors[state.error]}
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
