import type { APIRoute } from "astro";
import { SITE_ORIGIN } from "../lib/site";
import { buildRobotsTxt } from "../lib/server/robots";

// robots.txt собирается из SITE_URL: после смены домена старый sitemap не остаётся в файле.
export const prerender = false;

export const GET: APIRoute = () => new Response(buildRobotsTxt(SITE_ORIGIN), {
  headers: {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=3600",
  },
});
