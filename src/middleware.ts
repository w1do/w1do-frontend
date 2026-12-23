import { defineMiddleware } from "astro:middleware";
import type { APIContext } from "astro";
import { canonicalSitePath, cityPath, isSharedPath, regionalHref } from "./lib/regions";
import { SITE_ORIGIN } from "./lib/site";
import { wwwRedirect } from "./lib/www-redirect";
import { defaultCity, getCities } from "./lib/server/w1do/cities";
import { regionalHtml } from "./lib/server/regional-html";
import { legacyContentPath } from "./lib/server/w1do/sitemap";
import { HTML_CACHE_CONTROL, htmlCacheKey, readHtml, writeHtml } from "./lib/server/html-cache";
import { getServiceHubs } from "./lib/server/w1do/services";
import { COURSES_SESSION_COOKIE } from "./lib/server/w1do/courses-auth";
import { resolveLegacy } from "./lib/legacy-redirects";
import { fetchFeed, normalizeFeedPath } from "./lib/server/w1do/feeds";
import { LEADS_API_BASE_URL, LEADS_API_KEY } from "astro:env/server";

// Legacy-карты и мёртвые адреса: 410 без нормализации слэша, чтобы не строить цепочку редиректов.
const GONE_BODY = `<?xml version="1.0" encoding="UTF-8"?><error>410 Gone</error>`;

function legacyPagePath(path: string): string {
  const resolved = resolveLegacy(path);
  return resolved?.kind === "redirect" ? resolved.target : canonicalSitePath(path);
}

function htmlHeaders(source?: Headers): Headers {
  const headers = new Headers(source);
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", HTML_CACHE_CONTROL);
  headers.delete("Content-Length");
  headers.delete("ETag");
  return headers;
}

/** Ответ запрещает кеширование: его нельзя ни отдавать из кеша, ни класть в него. */
function isNoStore(response: Response): boolean {
  return /(?:^|[\s,])no-store(?:[\s,]|$)/i.test(response.headers.get("Cache-Control") || "");
}

/**
 * Отдаёт HTML из кеша, а промах кеширует: только 200 text/html и только для чтения.
 * Страницы с сессией курсов и ответы с Cache-Control: no-store собраны под посетителя,
 * поэтому общий кеш по пути к ним не применяется.
 */
async function cachedHtmlResponse(context: APIContext, produce: () => Promise<Response>): Promise<Response> {
  const method = context.request.method;
  const sessionScoped = Boolean(context.cookies.get(COURSES_SESSION_COOKIE)?.value);
  const cacheable = (method === "GET" || method === "HEAD") && !sessionScoped;
  const key = htmlCacheKey(context.url.pathname, context.url.search);

  if (cacheable) {
    const cached = await readHtml(key);
    if (cached !== undefined) {
      return new Response(cached, { status: 200, headers: htmlHeaders() });
    }
  }

  const response = await produce();
  if (response.headers.get("Location")) {
    return new Response(response.body, { status: response.status, headers: htmlHeaders(response.headers) });
  }
  const isHtml = response.headers.get("Content-Type")?.includes("text/html") ?? false;
  if (!cacheable || response.status !== 200 || !isHtml || isNoStore(response)) return response;

  const html = await response.text();
  await writeHtml(key, html);
  return new Response(html, { status: 200, headers: htmlHeaders(response.headers) });
}

export const onRequest = defineMiddleware(async (context, next) => {
  // www-зеркало уводим первым правилом: один 301 на apex с тем же путём и query,
  // чтобы не строить цепочку с нормализацией слэша и legacy-редиректами.
  const wwwTarget = wwwRedirect(context.url, SITE_ORIGIN);
  if (wwwTarget) return context.redirect(wwwTarget, 301);
  const legacy = resolveLegacy(context.url.pathname);
  if (legacy?.kind === "gone") {
    return new Response(GONE_BODY, {
      status: 410, headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
  }
  const currentPath = context.url.pathname.replace(/\/$/, "") || "/";
  if (legacy?.kind === "redirect") return context.redirect(legacy.target + context.url.search, 301);
  const canonicalTarget = canonicalSitePath(currentPath);
  if (canonicalTarget !== currentPath) return context.redirect(canonicalTarget + context.url.search, 301);
  const feed = normalizeFeedPath(currentPath);
  if (feed) {
    const method = context.request.method;
    if (method !== "GET" && method !== "HEAD") {
      return new Response("Method Not Allowed", {
        status: 405, headers: { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" },
      });
    }
    return fetchFeed(feed, method, LEADS_API_BASE_URL, LEADS_API_KEY);
  }
  const hasTrailingSlash = context.url.pathname !== currentPath;
  const isReadRequest = context.request.method === "GET" || context.request.method === "HEAD";
  // Rewrites run middleware again. Only the outer request regionalises the response.
  if (context.locals.region) return next();
  // Услуги нужны шапке и подвалу на каждой HTML-странице: стартуем загрузку до её рендера,
  // чтобы запрос шёл параллельно данным самой страницы.
  if (isReadRequest && !currentPath.startsWith("/api/")) void getServiceHubs().catch(() => undefined);
  if (isSharedPath(currentPath)) {
    if (hasTrailingSlash && currentPath.startsWith("/api/")) {
      return context.redirect(currentPath + context.url.search, isReadRequest ? 301 : 308);
    }
    return cachedHtmlResponse(context, next);
  }
  let cities;
  try { cities = await getCities(); }
  catch {
    return new Response("Список регионов временно недоступен. Попробуйте позже.", {
      status: 503, headers: { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "60", "X-Robots-Tag": "noindex" },
    });
  }
  const segments = context.url.pathname.split("/").filter(Boolean);
  const defaultCitySlug = defaultCity(cities).slug;
  const city = cities.find(city => city.slug === (segments[0] || defaultCitySlug));
  if (!city) {
    const cmsCity = segments[0] === "cities" && segments.length === 2
      ? cities.find(city => city.slug === segments[1]) : undefined;
    if (cmsCity) return context.redirect(`${cityPath(cmsCity.slug, defaultCitySlug)}${context.url.search}`, 301);
    const legacyPath = await legacyContentPath(currentPath);
    if (legacyPath !== currentPath) return context.redirect(`${legacyPath}${context.url.search}`, 301);
    return cachedHtmlResponse(context, async () => {
      const response = await next();
      if (hasTrailingSlash && isReadRequest && response.ok && response.headers.get("Content-Type")?.includes("text/html")) {
        return context.redirect(currentPath + context.url.search, 301);
      }
      return response;
    });
  }
  const requestedPath = `/${segments.slice(1).join("/")}`;
  if (isSharedPath(requestedPath)) return new Response("Страница не найдена", { status: 404 });
  if (requestedPath !== "/") {
    // Previously generated regional inner pages now redirect to the shared page.
    const path = await legacyContentPath(legacyPagePath(requestedPath));
    return context.redirect(`${path}${context.url.search}`, 301);
  }
  if (context.url.pathname !== cityPath(city.slug, defaultCitySlug)) return context.redirect(`${cityPath(city.slug, defaultCitySlug)}${context.url.search}`, 301);
  context.locals.region = { city, cities, path: "/", defaultCitySlug };
  return cachedHtmlResponse(context, async () => {
    const target = new URL(context.url);
    target.pathname = "/";
    const response = context.url.pathname === "/" ? await next() : await context.rewrite(target);
    const headers = new Headers(response.headers);
    const location = headers.get("Location");
    if (location) headers.set("Location", regionalHref(location, context.locals.region));
    if (!headers.get("Content-Type")?.includes("text/html")) {
      return new Response(response.body, { status: response.status, headers });
    }
    headers.delete("Content-Length");
    headers.delete("ETag");
    return new Response(regionalHtml(await response.text(), context.locals.region), {
      status: response.status, headers,
    });
  });
});
