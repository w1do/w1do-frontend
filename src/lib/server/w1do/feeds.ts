const FEED_PATH = /^\/(?:[a-z0-9._-]+\/)*[a-z0-9._-]+\.(?:xml|atom)$/;
const RESERVED_FEEDS = new Set(["/sitemap.xml", "/sitemap-index.xml"]);
const RESERVED_PREFIXES = ["/api/", "/_astro/", "/images/", "/videos/", "/fonts/", "/js/", "/assets/", "/chunks/", "/entry/"];
const FEED_TIMEOUT = 10_000;

export function normalizeFeedPath(pathname: string): string | undefined {
  if (!pathname.startsWith("/")) return undefined;
  const path = pathname.toLowerCase();
  if (path.includes("..") || path.includes("\\") || path.includes("//") || path.includes("%")) return undefined;
  if (!FEED_PATH.test(path) || RESERVED_FEEDS.has(path)) return undefined;
  if (RESERVED_PREFIXES.some(prefix => path.startsWith(prefix))) return undefined;
  return path.slice(1);
}

function unavailable(): Response {
  return new Response("Лента временно недоступна.", {
    status: 502,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

export async function fetchFeed(
  path: string,
  method: "GET" | "HEAD",
  baseUrl: string | undefined,
  apiKey: string | undefined,
): Promise<Response> {
  if (!apiKey) return unavailable();
  let response: Response;
  try {
    const url = new URL(`/api/v1/content/feeds/${path}`, baseUrl || "https://backend.w1do.ru");
    response = await fetch(url, {
      method,
      headers: { "X-Api-Key": apiKey },
      signal: AbortSignal.timeout(FEED_TIMEOUT),
    });
  } catch {
    return unavailable();
  }
  const headers = new Headers();
  const contentType = response.headers.get("Content-Type");
  if (contentType) headers.set("Content-Type", contentType);
  return new Response(method === "HEAD" ? null : response.body, { status: response.status, headers });
}
