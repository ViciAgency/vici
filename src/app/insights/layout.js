import Link from "next/link";
import FooterBar from "@/components/footer-bar";
import FooterWordmark from "@/components/footer-wordmark";
import { DrawnUnderline } from "@/components/scroll-effects";
import Header from "@/components/sections/header";

// Frame shared by the Insights list and every article: the site header, the
// page, then a short call to action and the footer from the home page.
export default function InsightsLayout({ children }) {
  return (
    <div className="w-full overflow-clip bg-ink font-sans text-white">
      <Header current="/insights" />
      <main>{children}</main>
      <section className="bg-ink">
        <div className="wrap pt-[clamp(80px,9vw,140px)]">
          <div className="flex flex-wrap items-end justify-between gap-8 border-t border-line pt-[clamp(48px,6vw,96px)]">
            {/* From tablets up, the question is split over two lines of about the
                same length. */}
            <h2 className="h2">
              <span className="md:block">Is your website</span>{" "}
              <DrawnUnderline>holding you back?</DrawnUnderline>
            </h2>
            <Link
              href="/#contact"
              className="btn-primary inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 text-base font-medium"
            >
              Let&apos;s find out <span aria-hidden="true">→</span>
            </Link>
          </div>
          <FooterBar className="mt-[clamp(80px,9vw,140px)]" />
        </div>
        <FooterWordmark />
      </section>
    </div>
  );
}
