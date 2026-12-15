"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { usePathname } from "next/navigation";

// Google Tag Manager container, set up from Google Analytics. Google
// Analytics itself is configured inside the container, not here. The script
// loads after the page is interactive, so it doesn't slow down the first paint.
const gtmId = "GTM-TMCNP2RL";

// Every page except the Studio, where only our team goes: those visits
// would count as traffic.
export default function Analytics() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;
  return <GoogleTagManager gtmId={gtmId} />;
}
