import Link from "next/link";
import MenuLink from "@/components/menu-link";
import MobileMenu from "@/components/mobile-menu";
import ScrollHeader from "@/components/scroll-header";
import { nav } from "@/content/site";

// Shared by the home page, the Insights pages and the privacy policy. Below
// tablet width the nav moves into a Menu button (mobile-menu.js), and the
// header comes back when you scroll up (scroll-header.js). `current` is the page
// you're on, if the menus need to know: "/" or "/insights" (see menu-link.js).
export default function Header({ current }) {
  return (
    <ScrollHeader className="wrap flex items-center justify-between gap-4 bg-ink py-[22px] text-white md:grid md:grid-cols-[1fr_auto_1fr]">
      <Link
        href="/"
        className="justify-self-start font-display text-xl font-bold tracking-[0.08em]"
      >
        VICI
      </Link>
      <nav className="hidden gap-7 text-[15px] md:flex">
        {nav.map((l) => (
          <MenuLink key={l.href} href={l.href} current={current} className="nav-link">
            {l.label}
          </MenuLink>
        ))}
      </nav>
      <div className="col-start-3 flex items-center gap-2 justify-self-end">
        <MenuLink
          href="/#contact"
          current={current}
          className="btn-primary inline-flex min-h-11 items-center gap-2.5 rounded-full px-5 text-[15px] font-medium whitespace-nowrap"
        >
          Let&apos;s talk
        </MenuLink>
        <MobileMenu current={current} />
      </div>
    </ScrollHeader>
  );
}
