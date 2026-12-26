/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Security headers on every page. Vercel already adds HTTPS-only
  // (Strict-Transport-Security). No full Content-Security-Policy yet: Google
  // Tag Manager, Sanity and Turnstile each load scripts from elsewhere, so it
  // would need care to get right.
  headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Only our own pages may show the site in a frame, so nobody can put
          // it inside theirs and trick visitors into clicking (clickjacking).
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Browsers use the type we send for each file, never guess another.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Other sites see only our domain when a visitor follows a link,
          // not the full page address.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // The site never needs the camera, microphone or location.
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
