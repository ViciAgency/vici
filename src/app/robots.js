// Served as /robots.txt. Every crawler, AI ones included (GPTBot,
// Google-Extended, ClaudeBot, PerplexityBot…), may read the whole site.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.viciagency.jp/sitemap.xml",
  };
}
