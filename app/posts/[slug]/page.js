import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPost, formatDate, coverUrl } from "../../lib/blog";
import styles from "../../blog/page.module.css";

/** SEO per post — falls back to the excerpt when no seoTitle is set. */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt || post.title,
    alternates: { canonical: `/posts/${slug}` },
    openGraph: { type: "article", images: post.coverImage ? [coverUrl(post.coverImage)] : undefined },
  };
}

/**
 * Article body. Runs inside <Suspense> (see BlogReader) so `params` +
 * API data resolve per request while the shell prerenders.
 */
async function Article({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const meta = [post.publishedAt ? formatDate(post.publishedAt) : null, post.readingMinutes ? `${post.readingMinutes} min read` : null, post.views != null ? `${post.views} reads` : null]
    .filter(Boolean)
    .join(" · ");

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: post.authorName ? { "@type": "Person", name: post.authorName } : undefined,
    image: post.coverImage ? coverUrl(post.coverImage) : undefined,
    mainEntityOfPage: `https://blog.aibxo.com/posts/${slug}`,
  };

  return (
    <article className={styles.article}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
      <Link href="/" className={`text-link ${styles.back}`}>← All posts</Link>
      <p className={styles.meta}>{meta}{post.authorName ? ` · By ${post.authorName}` : ""}</p>
      <h1>{post.title}</h1>
      {post.excerpt ? <p className="lede">{post.excerpt}</p> : null}
      {post.tags?.length ? (
        <p className={styles.tagRow}>
          {post.tags.map((t) => (
            <Link key={t} href={`/?tag=${encodeURIComponent(t)}`} className={styles.tag}>#{t}</Link>
          ))}
        </p>
      ) : null}
      {post.coverImage ? (
        <figure className={styles.cover}>
          <Image src={coverUrl(post.coverImage)} alt="" width={1200} height={630} priority sizes="100vw" />
        </figure>
      ) : null}
      {/* contentHtml is sanitized server-side (sanitize-html allowlist). */}
      <div className={styles.body} dangerouslySetInnerHTML={{ __html: post.contentHtml || "<p>Empty post.</p>" }} />
    </article>
  );
}

/** /blog/[slug] — public reader. Shell prerenders, article streams. */
export default function BlogReader({ params }) {
  return (
    <main className={styles.wrap}>
      <div className="container">
        <Suspense fallback={<p className={styles.muted}>Loading post…</p>}>
          <Article params={params} />
        </Suspense>
      </div>
    </main>
  );
}
