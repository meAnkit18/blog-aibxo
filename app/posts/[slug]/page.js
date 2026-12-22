import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost, formatDate, coverUrl } from "../../lib/blog";
import { addArticleOutline } from "../../lib/article-outline";
import styles from "../../blog/page.module.css";

export const dynamic = "force-dynamic";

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

function Article({ post, slug }) {
  const { contentHtml, headings } = addArticleOutline(post.contentHtml || "<p>Empty post.</p>");
  const meta = [post.publishedAt ? formatDate(post.publishedAt) : null, post.readingMinutes ? `${post.readingMinutes} min read` : null, post.views != null ? `${post.views} reads` : null]
    .filter(Boolean)
    .join(" · ");

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: post.authorName === "aiBXO Editorial"
      ? { "@type": "Organization", name: post.authorName, url: "https://blog.aibxo.com/about" }
      : post.authorName ? { "@type": "Person", name: post.authorName } : undefined,
    image: post.coverImage ? coverUrl(post.coverImage) : undefined,
    mainEntityOfPage: `https://blog.aibxo.com/posts/${slug}`,
  };

  return (
    <div className={styles.readerLayout}>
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
          <Image src={coverUrl(post.coverImage)} alt="" width={1200} height={630} priority sizes="(max-width: 1099px) 100vw, 760px" />
        </figure>
      ) : null}
      {/* contentHtml is sanitized server-side (sanitize-html allowlist). */}
      <div className={styles.body} dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </article>
    {headings.length > 0 && (
      <aside className={styles.outline} aria-label="Article sections">
        <details className={styles.mobileOutline}>
          <summary>On this page</summary>
          <OutlineLinks headings={headings} />
        </details>
        <nav className={styles.desktopOutline} aria-label="On this page">
          <p>On this page</p>
          <OutlineLinks headings={headings} />
          <a className={styles.topLink} href="#top">Back to top ↑</a>
        </nav>
      </aside>
    )}
    </div>
  );
}

function OutlineLinks({ headings }) {
  return (
    <ol>
      {headings.map(({ id, text, level }) => (
        <li key={id} data-level={level}><a href={`#${id}`}>{text}</a></li>
      ))}
    </ol>
  );
}

export default async function BlogReader({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <main className={styles.wrap}>
      <div className="container">
        <Article post={post} slug={slug} />
      </div>
    </main>
  );
}
