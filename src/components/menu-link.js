import Link from "next/link";

// A link in the header or the phone menu. `current` is the page you're on: its
// own link gets marked, and on the home page the links to its sections are plain
// ones, like the rest of that page's (see section-jumps.js). Next's Link would
// only scroll there, and the next Tab would jump back up to the menu.
export default function MenuLink({ href, current, ...props }) {
  if (current === "/" && href.startsWith("/#")) return <a href={href.slice(1)} {...props} />;
  return <Link href={href} aria-current={href === current ? "true" : undefined} {...props} />;
}
