"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

// Google Tag Manager container, set up from Google Analytics. Google
// Analytics itself is configured inside the container, not here. The script
// loads after the page is interactive, so it doesn't slow down the first paint.
const gtmId = "GTM-TMCNP2RL";

// Only visits to this address count, not the ones to a copy on our computers
// or to Vercel's test addresses. If the site moves, change it here too, or the
// statistics stop.
const isLive = () => window.location.hostname === "www.viciagency.jp";
const isLiveOnServer = () => false; // The address is only known in the browser.
const neverChanges = () => () => {};

// Every page except the Studio, where only our team goes: those visits
// would count as traffic.
export default function Analytics() {
  const pathname = usePathname();
  const live = useSyncExternalStore(neverChanges, isLive, isLiveOnServer);
  if (!live || pathname?.startsWith("/studio")) return null;
  return <GoogleTagManager gtmId={gtmId} />;
}
