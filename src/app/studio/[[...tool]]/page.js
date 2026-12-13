import { connection } from "next/server";
import { Suspense } from "react";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

// The Sanity Studio, where Insights are written and published. It's a whole
// app of its own that runs in the browser; search engines are kept out by
// robots.txt and the noindex tag in `metadata`.
export { metadata, viewport } from "next-sanity/studio";

// Only the team opens the Studio, so it's rendered on request instead of
// being built ahead of time. connection() tells Next.js that; without it the
// build stops on this route's catch-all address (/studio/anything/…).
async function OnRequest() {
  await connection();
  return null;
}

export default function StudioPage() {
  return (
    <>
      <Suspense>
        <OnRequest />
      </Suspense>
      <NextStudio config={config} />
    </>
  );
}
