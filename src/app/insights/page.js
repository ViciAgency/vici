import Link from "next/link";
import { Image } from "next-sanity/image";
import { getPosts } from "@/sanity/data";
import { formatDate } from "@/sanity/format";

// For Google and link previews only; the page itself says less, on purpose.
const description =
  "What Vici, a Shopify agency in Tokyo, learns about how people find and buy from food shops, from Instagram to ChatGPT.";

export const metadata = {
  title: "Insights — Vici",
  description,
  alternates: { canonical: "/insights" },
  // Setting openGraph here replaces the site-wide one, image included, so the
  // shared preview image (src/app/opengraph-image.png) is named again.
  openGraph: { title: "Insights — Vici", description, url: "/insights", images: ["/opengraph-image.png"] },
  twitter: { title: "Insights — Vici", description, images: ["/opengraph-image.png"] },
};

export default async function InsightsPage() {
  const posts = await getPosts();

  return (
    <div className="wrap pt-[clamp(48px,6vw,96px)]">
      <p className="meta mb-6">Insights</p>
      <h1 className="h2">
        Shopping keeps&nbsp;changing.
        <br />
        So do&nbsp;we.
      </h1>
      <p className="mt-6 mb-0 max-w-[560px] text-lg leading-normal text-soft">
        Want to know what we know? Keep&nbsp;reading.
      </p>

      {posts.length === 0 ? (
        <p className="mt-16 mb-0 border-t border-line pt-8 text-soft">
          Nothing here yet. We&apos;re&nbsp;writing.
        </p>
      ) : (
        <ul className="mt-16 mb-0 grid list-none gap-x-8 gap-y-14 p-0 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/insights/${post.slug}`} className="group block">
                {post.mainImage?.asset && (
                  <div className="mb-5 aspect-[3/2] overflow-hidden bg-ink-3">
                    <Image
                      src={post.mainImage}
                      alt={post.mainImage.alt || ""}
                      width={900}
                      height={600}
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <p className="meta mt-0 mb-3">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </p>
                <h2 className="mt-0 mb-3 text-[length:clamp(22px,2vw,28px)] leading-tight font-medium tracking-[-0.03em] transition-colors group-hover:text-amber">
                  {post.title}
                </h2>
                <p className="m-0 leading-normal text-dim-3">{post.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
