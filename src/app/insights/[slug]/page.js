import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { Image } from "next-sanity/image";
import { Suspense } from "react";
import { linkPreview } from "@/lib/link-preview";
import { getPost, getPosts } from "@/sanity/data";
import { formatDate } from "@/sanity/format";

const site = "https://www.viciagency.jp";

// Posts that exist at build time are made then; newer ones are made on their
// first visit and cached. Cache Components needs at least one value here, so
// with no posts yet a placeholder stands in, and it shows the 404 page.
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  // The cover image makes the link preview; without one, the site's own does.
  // Always a JPEG: a PNG can be over 1 MB, and WhatsApp leaves out heavy images.
  const image = post.mainImage?.asset?.url
    ? {
        url: `${post.mainImage.asset.url}?w=1200&h=630&fit=crop&fm=jpg`,
        width: 1200,
        height: 630,
        alt: post.mainImage.alt,
      }
    : undefined;
  return {
    title: `${post.title} — Vici`,
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
    ...linkPreview({
      title: post.title,
      description: post.excerpt,
      path: `/insights/${post.slug}`,
      image,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: [post.author],
    }),
  };
}

// How the article body looks. Headings, quotes, lists, links and images are
// all the Studio offers, so that's all this needs to cover.
const components = {
  block: {
    normal: ({ children }) => <p className="my-5 text-lg leading-[1.7] text-soft-2">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-14 mb-4 text-[length:clamp(26px,2.6vw,36px)] leading-tight font-medium tracking-[-0.03em]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-10 mb-3 text-[length:clamp(20px,1.8vw,24px)] leading-snug font-medium tracking-[-0.02em]">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 border-l-2 border-amber pl-6 text-xl leading-normal text-white">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="my-5 list-disc pl-6 text-lg leading-[1.7] text-soft-2">{children}</ul>,
    number: ({ children }) => <ol className="my-5 list-decimal pl-6 text-lg leading-[1.7] text-soft-2">{children}</ol>,
  },
  listItem: ({ children }) => <li className="my-1.5 pl-1">{children}</li>,
  marks: {
    link: ({ value, children }) => {
      const href = value?.href || "";
      const external = /^https?:\/\//.test(href) && !href.startsWith(site);
      return (
        <a
          href={href}
          className="link-underline border-b border-dim-1 text-white"
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) =>
      value?.asset ? (
        <figure className="my-10">
          <Image src={value} alt={value.alt || ""} width={1400} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full" />
          {value.caption && <figcaption className="meta mt-3">{value.caption}</figcaption>}
        </figure>
      ) : null,
  },
};

async function Article({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = `${site}/insights/${post.slug}`;
  // Structured data for search engines and AI assistants: what the article
  // is, who wrote it, when, and that Vici published it.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url,
    mainEntityOfPage: url,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${site}/#business` },
    ...(post.mainImage?.asset?.url && { image: post.mainImage.asset.url }),
  };

  return (
    <article className="wrap pt-[clamp(48px,6vw,96px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-[720px]">
        <Link href="/insights" className="meta link-muted">
          ← All insights
        </Link>
        <h1 className="mt-8 mb-6 text-[length:clamp(36px,4.6vw,64px)] leading-[1.02] font-medium tracking-[-0.045em]">
          {post.title}
        </h1>
        <p className="meta m-0">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {post.author}
        </p>
      </div>

      {post.mainImage?.asset && (
        <figure className="mx-auto mt-12 mb-0 max-w-[1100px]">
          <Image
            src={post.mainImage}
            alt={post.mainImage.alt || ""}
            width={2200}
            sizes="(min-width: 1200px) 1100px, 100vw"
            preload
            className="h-auto w-full"
          />
          {post.mainImage.caption && <figcaption className="meta mt-3">{post.mainImage.caption}</figcaption>}
        </figure>
      )}

      <div className="mx-auto mt-10 max-w-[720px]">
        <p className="mt-0 mb-8 text-xl leading-normal text-white">{post.excerpt}</p>
        <PortableText value={post.body} components={components} />
      </div>
    </article>
  );
}

export default function InsightPage({ params }) {
  return (
    <Suspense fallback={<div className="wrap min-h-[60vh]" />}>
      <Article params={params} />
    </Suspense>
  );
}
