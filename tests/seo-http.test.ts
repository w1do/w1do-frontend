import assert from "node:assert/strict";
import test from "node:test";
import { GONE_PATHS, GONE_SITEMAP_PATHS, LEGACY_REDIRECTS, isGonePath } from "../src/lib/legacy-redirects.ts";
import { buildRobotsTxt } from "../src/lib/server/robots.ts";

test("legacy-карты и мёртвые адреса отвечают 410, живые пути — нет", () => {
  for (const path of [...GONE_SITEMAP_PATHS, ...GONE_PATHS]) {
    assert.equal(isGonePath(path), true, `${path} должен отдавать 410`);
    assert.equal(isGonePath(`${path}/`), true, `${path}/ должен отдавать 410`);
  }
  for (const path of ["/", "/blog", "/sitemap.xml", "/sitemap-index.xml", "/case", "/apps-page"]) {
    assert.equal(isGonePath(path), false, `${path} не должен отдавать 410`);
  }
});

test("новые legacy-редиректы ведут на живые страницы без цепочек", () => {
  assert.equal(LEGACY_REDIRECTS["/posts"], "/blog");
  assert.equal(LEGACY_REDIRECTS["/integraciia"], "/services/ai-integration");
  assert.equal(LEGACY_REDIRECTS["/blog/skolko-stoit-sait"], "/services/web-development");

  for (const [from, target] of Object.entries(LEGACY_REDIRECTS)) {
    assert.equal(target in LEGACY_REDIRECTS, false, `${from} ведёт в другой редирект: ${target}`);
    assert.equal(isGonePath(target), false, `${from} ведёт на 410: ${target}`);
  }
});

test("robots.txt объявляет индекс и основную карту", () => {
  const robots = buildRobotsTxt("https://example.test");
  const directives = robots.split("\n").filter(line => line.startsWith("Sitemap:"));
  assert.deepEqual(directives, [
    "Sitemap: https://example.test/sitemap-index.xml",
    "Sitemap: https://example.test/sitemap.xml",
  ]);
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Disallow: \/api\/$/m);
});
