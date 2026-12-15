import { getPosts } from "@/sanity/data";

const site = "https://www.viciagency.jp";

// Served as /sitemap.xml: the home page, the Insights list and every article.
export default async function sitemap() {
  const posts = await getPosts();
  return [
    { url: `${site}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/insights`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...posts.map((post) => ({
      url: `${site}/insights/${post.slug}`,
      lastModified: post._updatedAt,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
