import Image from "next/image";
import Link from "next/link";
import { getPosts, formatDate, coverUrl } from "./lib/blog";

export async function generateMetadata({ searchParams }) {
  const { q, tag, page } = await searchParams;
  const canonical = page > 1 && !q && !tag ? `/?page=${encodeURIComponent(page)}` : "/";
  return { alternates: { canonical }, robots: q || tag ? { index: false, follow: true } : undefined };
}

function Post({ post, featured = false }) {
  return (
    <article className={featured ? "news-feature" : "news-item"}>
      {featured && post.coverImage && (
        <Link href={`/posts/${post.slug}`} tabIndex={-1} aria-hidden="true">
          <Image src={coverUrl(post.coverImage)} alt="" width={960} height={540} priority />
        </Link>
      )}
      <p className="news-meta">
        {post.tags?.[0] && <Link href={`/?tag=${encodeURIComponent(post.tags[0])}`}>{post.tags[0]}</Link>}
        {post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}
      </p>
      <h3><Link href={`/posts/${post.slug}`}>{post.title}</Link></h3>
      {post.excerpt && <p className="news-summary">{post.excerpt}</p>}
    </article>
  );
}

export default async function Newsroom({ searchParams }) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const tag = typeof params.tag === "string" ? params.tag.trim().slice(0, 40) : "";
  const requestedPage = Number.parseInt(params.page, 10);
  const page = Number.isSafeInteger(requestedPage) ? Math.max(requestedPage, 1) : 1;
  const data = await getPosts({ page, limit: 12, q, tag });
  const posts = data?.posts ?? [];
  const showLead = page === 1 && !q && !tag && posts.length > 0;
  const archive = showLead ? posts.slice(5) : posts;

  function pageUrl(nextPage) {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (tag) query.set("tag", tag);
    if (nextPage > 1) query.set("page", String(nextPage));
    return query.size ? `/?${query}#archive` : "/#archive";
  }

  return (
    <main className="container newsroom">
      <h1>Blog</h1>
      <p className="lede">Open-source AI, developer tools, and notes from the aiBXO lab.</p>
      {showLead && (
        <section className="news-lead">
          <h2>Latest posts</h2>
          <div className="news-lead-grid">
            <Post post={posts[0]} featured />
            {posts.length > 1 && <div className="news-list">{posts.slice(1, 5).map((post) => <Post key={post.id} post={post} />)}</div>}
          </div>
        </section>
      )}
      <section id="archive" className="news-archive">
        <div className="news-archive-head">
          <h2>{tag ? `Posts tagged ${tag}` : "Archive"}</h2>
          <form action="/#archive" role="search">
            {tag && <input type="hidden" name="tag" value={tag} />}
            <input type="search" name="q" aria-label="Search posts" placeholder="Search posts" defaultValue={q} />
            <button type="submit">Search</button>
          </form>
        </div>
        {(q || tag) && <Link href="/#archive">Clear filters</Link>}
        {!data && <p>Posts are temporarily unavailable. Please try again soon.</p>}
        {data && posts.length === 0 && <p>{q || tag ? "No posts match these filters." : "No posts have been published yet."}</p>}
        <div className="news-archive-grid">{archive.map((post) => <Post key={post.id} post={post} />)}</div>
        {data?.pagination.pages > 1 && (
          <nav className="news-pagination" aria-label="Archive pages">
            {page > 1 && <Link href={pageUrl(page - 1)}>← Newer posts</Link>}
            {page < data.pagination.pages && <Link href={pageUrl(page + 1)}>Older posts →</Link>}
          </nav>
        )}
      </section>
    </main>
  );
}
