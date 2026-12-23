import { getCollection } from "astro:content";
import type { SitemapPage } from "./regional-sitemap";
import { getCmsSitemapPages } from "./w1do/sitemap";
import { getBlogPosts } from "./w1do/blog";
import { getBlogCategories } from "./w1do/blog-categories";
import { getCases } from "./w1do/cases";
import { getOpenSourceProjects } from "./w1do/opensource";
import { getServices } from "./w1do/services";
import { getCategories as getCourseCategories, getCourses as getCourseEntries } from "./w1do/courses";
import { mergeSitemapPages } from "./sitemap-merge.ts";
import { LEGACY_REDIRECTS } from "../legacy-redirects";
import { robotsDirective } from "../seo";

let cache: { pages: SitemapPage[]; expiresAt: number } | undefined;
let pending: Promise<SitemapPage[]> | undefined;

// Страницы пагинации блога отдают robots noindex,follow, поэтому в карту сайта не входят.
const BLOG_PAGINATION_PATH = /^\/blog\/page\/\d+$/;

const isIndexable = (isIndex: boolean, robots?: string | null): boolean =>
  !/\bnoindex\b/i.test(robotsDirective(isIndex, robots) || "");

export async function getFullSitemapPages(): Promise<SitemapPage[]> {
  if (cache && cache.expiresAt > Date.now()) return cache.pages;
  if (pending) return pending;
  pending = collectPages().then(pages => {
    cache = { pages, expiresAt: Date.now() + 60_000 };
    return pages;
  }).finally(() => { pending = undefined; });
  return pending;
}

async function collectPages(): Promise<SitemapPage[]> {
  const [cms, posts, categories, cases, projects, services, hubs, spokes, courseCategories, courseEntries] = await Promise.all([
    getCmsSitemapPages(), getBlogPosts(), getBlogCategories(), getCases(), getOpenSourceProjects(), getServices(),
    getCollection("landingCluster", ({ data }) => data.hub === true), getCollection("landingSpoke"),
    getCourseCategories(), getCourseEntries(),
  ]);
  // Курсы: хаб, кластеры и страницы курсов. Уроки своих URL не имеют и в карту не попадают.
  const coursePages: SitemapPage[] = courseCategories.length ? [
    { path: "/courses", changefreq: "weekly", priority: 0.8 },
    ...courseCategories.map(category => ({ path: `/courses/${category.slug}`, changefreq: "weekly", priority: 0.7 })),
    ...courseEntries.map(course => ({
      path: `/courses/${course.categorySlug}/${course.slug}`,
      changefreq: "monthly",
      priority: 0.6,
    })),
  ] : [];
  const paths = ["/", "/about", "/contact", "/services", "/pricing", "/calculator", "/testimonials", "/knowledge", "/chat",
    "/blog", "/case", "/blog/categories", "/opensource",
    ...categories.filter(category => isIndexable(category.isIndex, category.robots)).map(category => `/blog/categories/${category.slug}`),
    ...cases.map(entry => `/case/${encodeURIComponent(entry.id)}`),
    ...projects.map(entry => `/opensource/${encodeURIComponent(entry.id)}`),
    ...hubs.map(hub => `/${hub.id}`),
    ...spokes.map(entry => `/${entry.data.cluster}/${entry.id.split("/").pop()}`),
  ];
  // Дата обновления услуги приходит из CMS; без неё lastmod не выводится.
  const servicePages: SitemapPage[] = services.map(service => ({
    path: service.url,
    ...(service.updatedAt ? { lastmod: service.updatedAt } : {}),
    changefreq: "weekly",
    priority: 0.7,
  }));
  const excludedPaths = [
    ...categories.filter(category => !isIndexable(category.isIndex, category.robots)).map(category => `/blog/categories/${category.slug}`),
    ...posts.filter(post => !isIndexable(post.data.isIndex, post.data.seo.robots)).map(post => post.url),
    // Адреса из LEGACY_REDIRECTS отвечают 301, поэтому в карту сайта не попадают.
    ...Object.keys(LEGACY_REDIRECTS),
  ];
  const postPaths = new Map(posts.map(post => [`/blog/${post.id}`, post.url]));
  return mergeSitemapPages([
    ...paths.map(path => ({ path, changefreq: "weekly", priority: path === "/" ? 1 : 0.7 })),
    ...servicePages,
    ...coursePages,
    ...cms.filter(page => !BLOG_PAGINATION_PATH.test(page.path))
      .map(page => ({ ...page, path: postPaths.get(page.path) || page.path })),
    ...posts.filter(post => isIndexable(post.data.isIndex, post.data.seo.robots)).map(post => ({ path: post.url,
      lastmod: post.data.modifiedDate || post.data.pubDate.toISOString(), changefreq: "monthly", priority: 0.7 })),
  ], excludedPaths);
}
