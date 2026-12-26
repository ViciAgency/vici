import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Suspense } from "react";
import Analytics from "@/components/analytics";
import { linkPreview } from "@/lib/link-preview";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Used for the VICI wordmark in the header and footer.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: "700",
});

const title = "Vici — Web agency in Tokyo";
const description =
  "Independent web agency in Tokyo. New websites, redesigns and monthly care, at a fixed price.";

// metadataBase turns the relative URLs in the metadata into full ones. Each page
// sets its own canonical URL (the homepage in src/app/page.js), so a page that
// doesn't, like the 404, doesn't claim to be the homepage.
export const metadata = {
  metadataBase: new URL("https://www.viciagency.jp"),
  title,
  description,
  ...linkPreview({ title, description, path: "/" }),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable}`}>
      {/* Suspense: on the Studio, which is rendered per request, the page
          address is only known then. */}
      <Suspense fallback={null}>
        <Analytics />
      </Suspense>
      <body>{children}</body>
    </html>
  );
}
