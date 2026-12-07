import { SITE_ORIGIN } from "../lib/regions";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { regionalSitemap } from "../lib/server/regional-sitemap";
import { getCmsSitemapPages } from "../lib/server/w1do/sitemap";
import { LEGACY_REDIRECTS } from "../lib/legacy-redirects";

export const GET: APIRoute = async () => {
  const [cmsPages, hubs, spokes] = await Promise.all([
    getCmsSitemapPages(), getCollection("landingCluster", ({ data }) => data.hub === true), getCollection("landingSpoke"),
  ]);
  const cmsPaths = new Set(cmsPages.map(page => page.path));
  const paths = ["/", "/about", "/contact", "/services", "/pricing", "/calculator", "/testimonials", "/knowledge", "/blog", "/case", "/blog/categories", "/opensource", "/chat",
    ...hubs.map(hub => `/${hub.id}`),
    ...spokes.map(entry => `/${entry.data.cluster}/${entry.id.split("/").pop()}`),
  ];
  return regionalSitemap(paths.filter(path => !cmsPaths.has(path) && !(path in LEGACY_REDIRECTS)).map(path => ({ path, changefreq: "weekly", priority: path === "/" ? 1 : 0.7 })),
    SITE_ORIGIN, true);
};
