import { getPosts } from "./lib/blog";

export const revalidate = 60;
export const dynamic = "force-dynamic";

export default async function sitemap() {
  const origin = "https://blog.aibxo.com";
  const urls = ["", "/about", "/contact", "/disclaimer", "/privacy", "/cookies", "/terms", "/dmca"].map((path) => ({ url: origin + path }));
  for (let page = 1; urls.length < 50000; page += 1) {
    const data = await getPosts({ page, limit: 50 });
    if (!data) throw new Error("Unable to load sitemap posts");
    urls.push(...data.posts.map((post) => ({
      url: `${origin}/posts/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt,
    })));
    if (page >= data.pagination.pages) break;
  }
  return urls.slice(0, 50000);
}
