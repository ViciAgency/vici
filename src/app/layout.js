import { Geist, Geist_Mono, Noto_Sans_JP, Space_Grotesk } from "next/font/google";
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

// Japanese text (e.g. the 東京 label). Not preloaded: the browser only fetches
// the slices of the font that the page actually uses.
const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  weight: ["500"],
  preload: false,
});

export const metadata = {
  title: "Vici — Shopify agency in Tokyo",
  description:
    "We build and manage Shopify stores for restaurants and food businesses in Tokyo.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${notoSansJp.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
