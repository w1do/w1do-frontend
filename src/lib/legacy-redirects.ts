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
};
