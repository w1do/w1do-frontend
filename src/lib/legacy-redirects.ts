// Старые адреса шаблона и файлов .html: постоянные редиректы на актуальные страницы.
export const LEGACY_REDIRECTS: Record<string, string> = {
  "/index.html": "/",
  "/projects": "/case",
  "/projects.html": "/case",
  "/team": "/about",
  "/team.html": "/about",
  "/faqs": "/knowledge",
  "/faqs.html": "/knowledge",
  "/services.html": "/services",
  "/about.html": "/about",
  "/pricing.html": "/pricing",
  "/blog.html": "/blog",
  "/testimonials.html": "/testimonials",
  // Аудит процессов переехал в спицу раздела консультаций: оба старых адреса ведут сюда.
  "/services/ai-roadmap-consulting/ai-process-audit": "/consultation/ai-audit",
  "/services/ai-integration/ai-process-audit": "/consultation/ai-audit",
// Старые адреса без .html, которые ещё держатся в индексе: ведут на живые страницы.
  "/posts": "/blog",
  "/integraciia": "/services/ai-integration",
  "/blog/skolko-stoit-sait": "/services/web-development",
  "/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita": "/services/web-development",
};

// Мёртвые разделы целиком: в индексе держатся не только корни, но и подпути.
// Правило срабатывает на сам префикс и на любой его подпуть.
export const LEGACY_PREFIX_REDIRECTS: readonly { prefix: string; target: string }[] = [
  { prefix: "/posts", target: "/blog" },
  { prefix: "/integraciia", target: "/services/ai-integration" },
];

// Legacy-карты сайта: дублировали sitemap.xml и больше не существуют.
export const GONE_SITEMAP_PATHS: readonly string[] = [
  "/sitemap-0.xml",
  "/blog-sitemap.xml",
  "/case-sitemap.xml",
  "/cms-sitemap.xml",
  "/content-sitemap.xml",
];

// Мёртвые адреса без однозначного живого аналога: редиректить некуда, отвечаем 410.
export const GONE_PATHS: readonly string[] = ["/apps", "/s", "/doker"];

// Мёртвые разделы, у которых в индексе остались подпути: отвечают 410 вместе с ними.
export const GONE_PREFIXES: readonly string[] = ["/apps", "/doker"];

const GONE_SET = new Set([...GONE_SITEMAP_PATHS, ...GONE_PATHS]);

// Путь без завершающего слэша: правила описаны без него.
function normalizedPath(pathname: string): string {
  return pathname.replace(/\/$/, "") || "/";
}

// Префикс совпадает только по границе сегмента: /posts/tag, но не /posts-page.
function hasPrefix(path: string, prefix: string): boolean {
  return path === prefix || path.startsWith(`${prefix}/`);
}

export type LegacyResolution =
  | { kind: "redirect"; target: string }
  | { kind: "gone" };

/**
 * Разбор legacy-адреса. Порядок: точный 301 → префиксный 301 → точный 410 → префиксный 410.
 * Цели редиректов не пересекаются с 410 и с префиксами, поэтому цепочек не возникает.
 */
export function resolveLegacy(pathname: string): LegacyResolution | null {
  const path = normalizedPath(pathname);
  const exactTarget = LEGACY_REDIRECTS[path];
  if (exactTarget) return { kind: "redirect", target: exactTarget };
  const prefixRule = LEGACY_PREFIX_REDIRECTS.find(({ prefix }) => hasPrefix(path, prefix));
  if (prefixRule) return { kind: "redirect", target: prefixRule.target };
  if (GONE_SET.has(path)) return { kind: "gone" };
  if (GONE_PREFIXES.some((prefix) => hasPrefix(path, prefix))) return { kind: "gone" };
  return null;
}

/** Путь отвечает 410 Gone — и с завершающим слэшем, и без него. */
export function isGonePath(pathname: string): boolean {
  return resolveLegacy(pathname)?.kind === "gone";
}
