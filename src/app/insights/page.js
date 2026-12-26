import Link from "next/link";
import { Image } from "next-sanity/image";
import { linkPreview } from "@/lib/link-preview";
import { getPosts } from "@/sanity/data";
import { formatDate } from "@/sanity/format";

const title = "Insights — Vici";
// For Google and link previews only; the page itself says less, on purpose.
const description =
  "Notes on websites, Shopify, email marketing and AI search, from Vici, a web agency in Tokyo.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/insights" },
  ...linkPreview({ title, description, path: "/insights" }),
};

export default async function InsightsPage() {
  const posts = await getPosts();

  return (
    <div className="wrap pt-[clamp(48px,6vw,96px)]">
      <p className="meta mb-6">Insights</p>
      <h1 className="h2">
        The web keeps&nbsp;changing.
        <br />
        So do&nbsp;we.
      </h1>
      {/* A nod to "Cogito, ergo sum", in Latin like the name Vici. */}
      <p className="mt-6 mb-0 max-w-[560px] text-lg leading-normal text-soft">
        <span lang="la">Cogito, ergo scribo.</span>
        <span className="meta mt-2 block text-dim-3">Latin · “I think, therefore I write.”</span>
      </p>

      {posts.length === 0 ? (
        <p className="mt-16 mb-0 border-t border-line pt-8 text-soft">
          Nothing here yet. We&apos;re&nbsp;writing.
        </p>
      ) : (
        <ul className="mt-16 mb-0 grid list-none gap-x-8 gap-y-14 p-0 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, i) => (
            <li key={post.slug} className="group relative self-start">
              {post.mainImage?.asset && (
                <div className="mb-5 aspect-[3/2] overflow-hidden bg-ink-3">
                  <Image
                    src={post.mainImage}
                    // Screen readers skip the image here. The title says what the
                    // article is about, and the article has the image's description.
                    alt=""
                    width={900}
                    height={600}
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    // The first image is on screen from the start, so it doesn't
                    // wait for the page to be laid out like the others do.
                    loading={i === 0 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : undefined}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              {/* Reversed: the date shows above the title, but screen readers
                  get the title first. */}
              <div className="flex flex-col-reverse">
                <h2 className="mt-0 mb-3 text-[length:clamp(22px,2vw,28px)] leading-tight font-medium tracking-[-0.03em] transition-colors group-hover:text-amber">
                  {/* Only the title is the link, so that's all a screen reader reads
                      out for it. Its ::after covers the card, so a click anywhere on
                      it works and the keyboard outline goes around the whole card.
                      The flex keeps the ::after out of the title's own lines, where
                      it makes Chrome leave single words on the last line. */}
                  <Link
                    href={`/insights/${post.slug}`}
                    className="flex outline-none after:absolute after:inset-0 after:outline-offset-3 after:outline-amber focus-visible:after:outline-2"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="meta mt-0 mb-3">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </p>
              </div>
              <p className="m-0 leading-normal text-dim-3">{post.excerpt}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
