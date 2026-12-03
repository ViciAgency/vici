import { nav } from "@/content/site";

export default function Header() {
  return (
    <header className="wrap relative z-[2] grid grid-cols-[1fr_auto_1fr] items-center gap-4 bg-ink py-[22px] text-white">
      <a href="#" className="font-display text-xl font-bold tracking-[0.08em]">
        VICI
      </a>
      <nav className="hidden gap-7 text-[15px] md:flex">
        {nav.map((l) => (
          <a key={l.href} className="nav-link" href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <a
        href="#contact"
        className="btn-primary col-start-3 inline-flex min-h-11 items-center gap-2.5 justify-self-end rounded-full px-5 text-[15px] font-medium"
      >
        Let&apos;s talk
      </a>
    </header>
  );
}
