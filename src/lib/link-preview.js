import hero from "@/assets/img/link-preview.png";

// What people see when a link to the site is shared on WhatsApp, LinkedIn, X
// and so on. When a page sets its own openGraph, Next.js replaces the whole
// site-wide one, so every page gets the full set from here. The image is a shot
// of the hero, 1200×630. Its address changes whenever the image does, so apps
// don't keep showing an old one.
const siteImage = {
  url: hero.src,
  width: hero.width,
  height: hero.height,
  alt: "Every business needs a website. That's all we do. Vici, independent web agency in Tokyo.",
};

// `more` is anything else openGraph takes, like the dates of an article.
export function linkPreview({ title, description, path, image = siteImage, ...more }) {
  return {
    openGraph: {
      type: "website",
      siteName: "Vici",
      locale: "en_US",
      title,
      description,
      url: path,
      images: [image],
      ...more,
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
