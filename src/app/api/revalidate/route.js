import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";

// Sanity calls this (a webhook) when an Insight is published, changed or
// deleted. It expires the cached posts at once (as the Next.js docs advise
// for webhooks), so the next visit to any page, the sitemap included, gets
// the new version instead of being rebuilt from the old copy. The secret is
// set both here (SANITY_REVALIDATE_SECRET) and in the webhook's settings in
// Sanity, so nobody else can trigger it.
export async function POST(req) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("Not set up", { status: 500 });

  try {
    const { isValidSignature, body } = await parseBody(req, secret, true);
    if (!isValidSignature) return new Response("Invalid signature", { status: 401 });
    if (body?._type && body._type !== "post") return new Response("Ignored", { status: 200 });

    revalidateTag("insights", { expire: 0 });
    return Response.json({ revalidated: true });
  } catch (error) {
    console.error("Sanity webhook failed:", error);
    return new Response("Bad request", { status: 400 });
  }
}
