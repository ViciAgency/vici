import { cacheLife, cacheTag } from "next/cache";
import { createClient, defineQuery } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

// Reads Insights from Sanity. Results are cached and tagged "insights":
// - Publishing in the Studio calls /api/revalidate (a Sanity webhook), which
//   marks the cache stale, so changes show up on the next visit.
// - Without the webhook, the cache still refreshes every hour.
// Until a project ID is set, every function returns nothing, so the site
// builds and the Insights page just shows that there are no posts yet.

const client = projectId
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
  : null;

// Only posts with the fields the pages need, and none dated in the future.
const published = `_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now()`;

const cardFields = `
  title,
  "slug": slug.current,
  excerpt,
  author,
  publishedAt,
  _updatedAt,
  mainImage{ alt, caption, hotspot, crop, asset->{ _id, url, metadata{ lqip, dimensions } } }
`;

const postsQuery = defineQuery(`*[${published}] | order(publishedAt desc){ ${cardFields} }`);

const postQuery = defineQuery(`*[${published} && slug.current == $slug][0]{
  ${cardFields},
  body[]{
    ...,
    _type == "image" => { ..., asset->{ _id, url, metadata{ lqip, dimensions } } }
  }
}`);

async function query(groq, params = {}) {
  "use cache";
  cacheTag("insights");
  cacheLife("hours");
  if (!client) return null;
  return client.fetch(groq, params);
}

export async function getPosts() {
  return (await query(postsQuery)) ?? [];
}

export async function getPost(slug) {
  return query(postQuery, { slug });
}
