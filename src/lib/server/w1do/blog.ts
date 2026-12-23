import localCovers from "./blog-covers.json";
import { SITE_ORIGIN } from "../../regions";
import { LEADS_API_BASE_URL, LEADS_API_KEY } from "astro:env/server";
import { cached } from "../cache";

interface ApiPost {
  slug: string;
  url: string;
  title: string;
  body: string | null;
  blocks?: Array<{ id: string; title: string; markdown: string }>;
  status: string;
  published_at: string;
  is_index: boolean;
  tags: string[];
  cover: { url: string; alt: string } | null;
  seo: { title?: string; description?: string; robots?: string | null; json_ld?: Record<string, unknown> } | null;
}

export interface BlogPost {
  id: string;
  url: string;
  body: string;
  blocks: Array<{ id: string; title: string; markdown: string }>;
  data: {
    title: string;
    description: string;
    pubDate: Date;
    modifiedDate: string | undefined;
    image: string | undefined;
    tags: string[];
    isIndex: boolean;
    seo: { title: string; description: string; robots?: string };
  };
}

function mapPost(post: ApiPost): BlogPost {
  const url = new URL(post.url, SITE_ORIGIN);
  const site = new URL(SITE_ORIGIN);
  const isSiteHost = url.hostname.replace(/^www\./, "") === site.hostname.replace(/^www\./, "");
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port !== site.port || !isSiteHost || !/^\/blog\/(?:[a-z0-9-]+\/)*[a-z0-9-]+$/.test(url.pathname)) {
    throw new Error("W1DO post returned an invalid URL.");
  }
  const description = post.seo?.description || (post.body || "").replace(/[#*_`]/g, "").slice(0,160);
  const originalDate = post.seo?.json_ld?.datePublished;
  const modifiedDate = post.seo?.json_ld?.dateModified;
  return {
    id: post.slug,
    url: url.pathname,
    body: post.body || "",
    blocks: Array.isArray(post.blocks) ? post.blocks.filter(block =>
      block && typeof block.id === "string" && typeof block.title === "string" && typeof block.markdown === "string"
    ) : [],
    data: {
      title: post.title,
      description,
      pubDate: new Date(typeof originalDate === "string" ? originalDate : post.published_at),
      modifiedDate: typeof modifiedDate === "string" ? modifiedDate : undefined,
      image: post.cover?.url ? (localCovers as Record<string, string>)[post.cover.url] || post.cover.url : undefined,
      tags: [...new Set((post.tags || []).filter((tag): tag is string => typeof tag === "string")
        .map(tag => tag.trim()).filter(Boolean))],
      isIndex: post.is_index,
      seo: { title: post.seo?.title || post.title, description, robots: post.seo?.robots || undefined },
    },
  };
}

async function request(path: string, cursor?: string, category?: number, localized = true): Promise<Response> {
  if (!LEADS_API_KEY) throw new Error("W1DO API key is not configured.");
  const url = new URL(path, LEADS_API_BASE_URL || "https://backend.w1do.ru");
  if (localized) url.searchParams.set("locale", "ru");
  if (cursor) url.searchParams.set("cursor", cursor);
  if (category) url.searchParams.set("category", String(category));
  return fetch(url, {
    headers: { Accept: "application/json", "X-Api-Key": LEADS_API_KEY },
    signal: AbortSignal.timeout(10000),
  });
}

export async function getBlogPosts(category?: number): Promise<BlogPost[]> {
  const posts = await cached(`w1do:posts:${category ?? "all"}`, { ttlMs: 300_000, staleMs: 86_400_000 }, () => loadBlogPosts(category));
  return posts.map(restoreDates);
}

// Из Redis кеш приходит разобранным JSON: дата публикации теряет тип Date и становится строкой.
// Возвращаем Date на чтении, чтобы страницы блога и sitemap работали с одним типом.
function restoreDates(post: BlogPost): BlogPost {
  const cachedDate: unknown = post.data.pubDate;
  if (cachedDate instanceof Date) return post;
  const parsed = new Date(typeof cachedDate === "string" || typeof cachedDate === "number" ? cachedDate : NaN);
  // Битое значение не роняем: подставляем эпоху, остальные поля поста остаются как есть.
  return { ...post, data: { ...post.data, pubDate: Number.isNaN(parsed.getTime()) ? new Date(0) : parsed } };
}

async function loadBlogPosts(category?: number): Promise<BlogPost[]> {
  const posts: ApiPost[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;
  do {
    const response = await request("/api/v1/content/posts", cursor, category);
    if (!response.ok) throw new Error(`W1DO posts API returned HTTP ${response.status}.`);
    const result = await response.json() as { data: ApiPost[]; meta?: { next_cursor?: string | null } };
    if (!Array.isArray(result.data)) throw new Error("W1DO posts API returned invalid data.");
    posts.push(...result.data);
    cursor = result.meta?.next_cursor || undefined;
    if (cursor && seen.has(cursor)) throw new Error("W1DO posts API repeated a cursor.");
    if (cursor) seen.add(cursor);
  } while (cursor);
  return posts.filter(post => post.status === "published").map(mapPost)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

let canonicalPaths: { paths: ReadonlyMap<string, string>; expiresAt: number } | undefined;
let pendingCanonicalPaths: Promise<ReadonlyMap<string, string>> | undefined;

export async function getBlogCanonicalPaths(): Promise<ReadonlyMap<string, string>> {
  if (canonicalPaths && canonicalPaths.expiresAt > Date.now()) return canonicalPaths.paths;
  if (!pendingCanonicalPaths) {
    pendingCanonicalPaths = getBlogPosts().then(posts => {
      const paths = new Map(posts.map(post => [`/blog/${post.id}`, post.url]));
      const engineering = paths.get("/blog/engineering");
      if (engineering) {
        paths.set("/blog/ai-agent-engineering", engineering);
        paths.set("/blog/ai-agents/ai-agent-engineering", engineering);
      }
      canonicalPaths = { paths, expiresAt: Date.now() + 60_000 };
      return paths;
    }).catch(() => canonicalPaths?.paths || new Map<string, string>())
      .finally(() => { pendingCanonicalPaths = undefined; });
  }
  return pendingCanonicalPaths;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  const response = await request(`/api/v1/content/posts/${encodeURIComponent(slug)}`);
  if (response.status === 404) return undefined;
  if (!response.ok) throw new Error(`W1DO posts API returned HTTP ${response.status}.`);
  const result = await response.json() as { data: ApiPost };
  if (result.data?.status !== "published") return undefined;
  const post = mapPost(result.data);
  // W1DO's localized response can omit names for tags that have no Russian translation.
  // Keep the localized article and recover only its existing tag names.
  if (!post.data.tags.length && result.data.tags?.length) {
    const fallback = await request(`/api/v1/content/posts/${encodeURIComponent(slug)}`, undefined, undefined, false);
    if (fallback.ok) {
      const original = await fallback.json() as { data: ApiPost };
      if (original.data?.slug === result.data.slug && original.data.status === "published") {
        post.data.tags = mapPost(original.data).data.tags;
      }
    }
  }
  return post;
}
