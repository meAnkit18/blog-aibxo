/**
 * Blog read helpers for the public website.
 *
 * The admin dashboard writes posts via the auth server; the website only
 * reads the published subset. All fetches use `revalidate: 60` (fresh
 * within a minute of publishing) and fail soft â€” returning `null` / `[]`
 * when the API is unreachable (e.g. local build without the server), so
 * pages fall back to placeholder content instead of 500ing.
 */

const API_BASE = (process.env.BLOG_API_URL ?? "https://auth-server.aibxo.com").replace(/\/$/, "");

function paramsToQuery(params = {}) {
  const search = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") search.set(k, String(v));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

/**
 * Paginated published posts. Returns `{ posts, pagination }` or `null`
 * when the API is unreachable.
 */
export async function getPosts({ page = 1, limit = 9, q = "", tag = "", sort = "newest" } = {}) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/blog${paramsToQuery({ page, limit, q, tag, sort })}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return { posts: data.posts ?? [], pagination: data.pagination ?? null };
  } catch {
    return null;
  }
}

/**
 * One published post by slug (increments views server-side).
 * Returns the post object or `null` when missing / API unreachable.
 */
export async function getPost(slug) {
  try {
    const res = await fetch(`${API_BASE}/api/v1/blog/${encodeURIComponent(slug)}`, {
      next: { revalidate: 60 },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error("Publishing API unavailable");
    const data = await res.json();
    return data.post ?? null;
  } catch (error) {
    throw new Error("Unable to load article", { cause: error });
  }
}

export function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function coverUrl(value) {
  return value?.startsWith("/") ? new URL(value, "https://www.aibxo.com").href : value;
}
