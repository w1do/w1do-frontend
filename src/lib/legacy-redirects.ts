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
};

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

const GONE_SET = new Set([...GONE_SITEMAP_PATHS, ...GONE_PATHS]);

/** Путь отвечает 410 Gone — и с завершающим слэшем, и без него. */
export function isGonePath(pathname: string): boolean {
  return GONE_SET.has(pathname.replace(/\/$/, "") || "/");
}
