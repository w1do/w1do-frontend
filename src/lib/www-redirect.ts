// www-зеркало склеивается с основным доменом одним 301: путь и query сохраняются.
// Правило работает только для www-хоста из SITE_URL, поэтому другие поддомены,
// локальная разработка и IP остаются нетронутыми.

const IPV4_HOST = /^\d{1,3}(?:\.\d{1,3}){3}$/;

/** Хост сайта из origin; null, если origin не разбирается. */
function siteHost(siteOrigin: string): string | null {
  try {
    return new URL(siteOrigin).hostname.toLowerCase() || null;
  } catch {
    return null;
  }
}

/** Хост без www и без порта: только домены, а не localhost и не IP. */
function bareHost(host: string): string | null {
  if (host.startsWith("[")) return null;
  if (host === "localhost" || host.endsWith(".localhost")) return null;
  if (IPV4_HOST.test(host)) return null;
  return host;
}

/**
 * Адрес для 301 с www-зеркала на основной домен или null, если редирект не нужен.
 * Результат всегда https, без завершающего слэша (кроме корня) и никогда не на www:
 * один переход ведёт сразу на финальный адрес, без цепочки с нормализацией слэша.
 */
export function wwwRedirect(url: URL, siteOrigin: string): string | null {
  const host = siteHost(siteOrigin);
  if (!host) return null;
  const apex = apexHost(host);
  if (!apex) return null;
  const requestHost = url.hostname.toLowerCase();
  if (requestHost !== `www.${apex}`) return null;
  return `https://${apex}${finalPath(url.pathname)}${url.search}`;
}

/** Путь финального адреса: завершающий слэш срезается ровно один, корень остаётся `/`. */
function finalPath(pathname: string): string {
  return pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname || "/";
}

/** Домен назначения: у самого сайта www быть не должно, иначе получилась бы петля. */
function apexHost(host: string): string | null {
  return bareHost(host.startsWith("www.") ? host.slice(4) : host);
}
