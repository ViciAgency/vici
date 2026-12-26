import Link from "next/link";
import FooterBar from "@/components/footer-bar";
import FooterWordmark from "@/components/footer-wordmark";
import Header from "@/components/sections/header";

// Shown for any address that doesn't exist, in the same frame as the other
// pages. Next adds the noindex tag on its own.
export const metadata = { title: "Page not found — Vici" };

export default function NotFound() {
  return (
    <div className="w-full overflow-clip bg-ink font-sans text-white">
      <Header />
      <main className="wrap pt-[clamp(48px,6vw,96px)]">
        <p className="meta mt-0 mb-6">404</p>
        <h1 className="h2 m-0">This page doesn&apos;t&nbsp;exist.</h1>
        <p className="mt-6 mb-0 max-w-[560px] text-lg leading-normal text-soft">
          It may have moved, or the link has a&nbsp;typo.
        </p>
        <div className="mt-10 flex flex-wrap gap-2.5">
          <Link
            href="/"
            className="btn-primary inline-flex min-h-14 items-center gap-3 rounded-full px-[26px] font-medium"
          >
            Back to the homepage{" "}
            <span className="arr" aria-hidden="true">
              →
            </span>
          </Link>
          <Link
            href="/insights"
            className="btn-outline inline-flex min-h-14 items-center rounded-full px-[26px] font-medium"
          >
            Read Insights
          </Link>
        </div>
      </main>
      <section className="bg-ink">
        <div className="wrap">
          <FooterBar className="mt-[clamp(80px,9vw,140px)]" />
        </div>
        <FooterWordmark />
      </section>
    </div>
  );
}
