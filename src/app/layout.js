import { GoogleTagManager } from "@next/third-parties/google";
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

const title = "Vici — Shopify agency in Tokyo";
const description = "We build agent-optimized Shopify stores for food businesses in Tokyo.";

// metadataBase turns the relative URLs below into full ones. The canonical
// URL tells search engines that www.viciagency.jp is the main address. The
// preview image is src/app/opengraph-image.png (a shot of the hero, 1200×630);
// Next adds its tags on its own.
export const metadata = {
  metadataBase: new URL("https://www.viciagency.jp"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Vici",
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

// Google Tag Manager container, set up from Google Analytics. Google
// Analytics itself is configured inside the container, not here. The script
// loads after the page is interactive, so it doesn't slow down the first paint.
const gtmId = "GTM-TMCNP2RL";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${notoSansJp.variable}`}
    >
      <GoogleTagManager gtmId={gtmId} />
      <body>{children}</body>
    </html>
  );
}
