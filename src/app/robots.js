// Served as /robots.txt. Every crawler, AI ones included (GPTBot,
// Google-Extended, ClaudeBot, PerplexityBot…), may read the whole site,
// except the Sanity Studio and the webhook, which aren't pages.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    sitemap: "https://www.viciagency.jp/sitemap.xml",
  };
}
