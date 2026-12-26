"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import MenuLink from "@/components/menu-link";
import { contact, nav } from "@/content/site";

// Phones and small tablets, where the header has no room for the nav. A
// native <dialog> opened with showModal() keeps focus inside the menu, closes
// on Escape, and hides the page behind it from screen readers.
export default function MobileMenu({ current }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  // Keep the page behind the menu from scrolling while it's open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const show = () => {
    dialog.current?.showModal();
    setOpen(true);
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="btn-outline inline-flex min-h-11 cursor-pointer items-center rounded-full px-5 text-[15px] font-medium md:hidden"
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-white opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200 backdrop:bg-transparent open:opacity-100 motion-reduce:transition-none starting:open:opacity-0 md:hidden"
      >
        <div className="flex h-full flex-col">
          <div className="wrap flex items-center justify-between py-[22px]">
            <Link href="/" onClick={close} className="font-display text-xl font-bold tracking-[0.08em]">
              VICI
            </Link>
            <button
              type="button"
              onClick={close}
              autoFocus
              className="btn-outline inline-flex min-h-11 cursor-pointer items-center rounded-full px-5 text-[15px] font-medium"
            >
              Close
            </button>
          </div>
          <nav className="wrap mt-[clamp(32px,8vh,72px)] flex flex-col">
            {nav.map((l) => (
              <MenuLink
                key={l.href}
                href={l.href}
                current={current}
                onClick={close}
                className="border-b border-line py-4 text-[clamp(32px,9vw,44px)] leading-tight font-medium tracking-[-0.04em] aria-[current]:text-amber"
              >
                {l.label}
              </MenuLink>
            ))}
          </nav>
          <div className="wrap mt-auto flex flex-col items-start gap-5 pb-10">
            <MenuLink
              href="/#contact"
              current={current}
              onClick={close}
              className="btn-primary inline-flex min-h-14 items-center gap-2.5 rounded-full px-[26px] font-medium"
            >
              Get a quote <span aria-hidden="true">→</span>
            </MenuLink>
            <a href={`mailto:${contact.email}`} className="link-underline text-soft">
              {contact.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
