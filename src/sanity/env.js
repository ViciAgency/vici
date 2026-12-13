// Which Sanity project and dataset the site reads from. Both come from
// .env.local (and Vercel): see .env.example. They're NEXT_PUBLIC_ because the
// Studio at /studio runs in the browser and needs them too; neither is secret.

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// The API date the queries are written for. Sanity keeps old dates working,
// so this only changes if we want newer API behaviour.
export const apiVersion = "2026-12-01";
