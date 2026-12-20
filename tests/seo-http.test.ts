import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  GONE_PATHS, GONE_PREFIXES, GONE_SITEMAP_PATHS, LEGACY_PREFIX_REDIRECTS, LEGACY_REDIRECTS, isGonePath, resolveLegacy,
} from "../src/lib/legacy-redirects.ts";
import { buildRobotsTxt } from "../src/lib/server/robots.ts";
import { pageSeo } from "../src/lib/seo.ts";
import { wwwRedirect } from "../src/lib/www-redirect.ts";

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
  assert.equal(LEGACY_REDIRECTS["/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita"], "/services/web-development");

  for (const [from, target] of Object.entries(LEGACY_REDIRECTS)) {
    assert.equal(target in LEGACY_REDIRECTS, false, `${from} ведёт в другой редирект: ${target}`);
    assert.equal(isGonePath(target), false, `${from} ведёт на 410: ${target}`);
  }
});

test("префиксные 301 закрывают подпути legacy-разделов", () => {
  for (const path of ["/posts/tag/foo", "/posts/category/bar", "/posts/tag/foo/"]) {
    assert.deepEqual(resolveLegacy(path), { kind: "redirect", target: "/blog" }, `${path} должен вести в /blog`);
  }
  assert.deepEqual(resolveLegacy("/integraciia/chat-gpt"), { kind: "redirect", target: "/services/ai-integration" });
  assert.deepEqual(resolveLegacy("/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita"),
    { kind: "redirect", target: "/services/web-development" });
});

test("префиксные 410 закрывают подпути мёртвых разделов", () => {
  for (const path of ["/apps/foo", "/apps/foo/", "/doker/compose"]) {
    assert.deepEqual(resolveLegacy(path), { kind: "gone" }, `${path} должен отдавать 410`);
  }
  // Совпадение только по границе сегмента: похожие живые адреса не задеты.
  for (const path of ["/apps-page", "/posts-page", "/integraciia-old"]) {
    assert.equal(resolveLegacy(path), null, `${path} не должен попадать под legacy-правила`);
  }
});

test("цели 301 не попадают в 410 и под префиксные правила — цепочек нет", () => {
  const targets = [
    ...Object.values(LEGACY_REDIRECTS),
    ...LEGACY_PREFIX_REDIRECTS.map(({ target }) => target),
  ];
  const gonePaths = [...GONE_SITEMAP_PATHS, ...GONE_PATHS, ...GONE_PREFIXES];
  for (const target of targets) {
    assert.equal(resolveLegacy(target), null, `${target} — цель редиректа снова попадает под legacy-правило`);
    for (const gone of gonePaths) {
      assert.equal(target === gone || target.startsWith(`${gone}/`), false, `${target} ведёт на 410: ${gone}`);
    }
    for (const { prefix } of LEGACY_PREFIX_REDIRECTS) {
      assert.equal(target === prefix || target.startsWith(`${prefix}/`), false, `${target} совпадает с префиксом ${prefix}`);
    }
  }
});

test("ссылка на /chat есть в навигации футера", () => {
  const footer = readFileSync(new URL("../src/components/shared/Footer.astro", import.meta.url), "utf8");
  assert.ok(footer.includes('label: "Чат с ИИ", href: "/chat"'), "в футере нет пункта «Чат с ИИ» на /chat");
});

test("мета исправленных страниц в пределах длины", () => {
  assert.ok(pageSeo["/services"].title.length <= 60, `title /services: ${pageSeo["/services"].title.length}`);
  const pricingDescription = pageSeo["/pricing"].description.length;
  assert.ok(pricingDescription >= 120 && pricingDescription <= 160, `description /pricing: ${pricingDescription}`);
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

test("www-зеркало уводится на apex одним 301 с путём и query", () => {
  const target = wwwRedirect(new URL("http://www.aicraft.agency/services?x=1"), "https://aicraft.agency");
  assert.equal(target, "https://aicraft.agency/services?x=1");
  assert.equal(wwwRedirect(new URL("http://www.aicraft.agency"), "https://aicraft.agency"), "https://aicraft.agency/");
  assert.equal(wwwRedirect(new URL("http://WWW.AICRAFT.AGENCY/blog/a?b=2"), "https://aicraft.agency"), "https://aicraft.agency/blog/a?b=2");
});

test("www-зеркало с завершающим слэшем ведёт сразу на финальный адрес", () => {
  assert.equal(wwwRedirect(new URL("http://www.aicraft.agency/services/?x=1"), "https://aicraft.agency"), "https://aicraft.agency/services?x=1");
  assert.equal(wwwRedirect(new URL("http://www.aicraft.agency/services/"), "https://aicraft.agency"), "https://aicraft.agency/services");
  assert.equal(wwwRedirect(new URL("http://www.aicraft.agency/"), "https://aicraft.agency"), "https://aicraft.agency/");
  // Результат уже финальный: повторная обработка редиректа не даёт.
  const target = wwwRedirect(new URL("http://www.aicraft.agency/services/?x=1"), "https://aicraft.agency");
  assert.ok(target);
  assert.equal(wwwRedirect(new URL(target), "https://aicraft.agency"), null);
});

test("www-редирект не срабатывает для apex, чужих хостов, localhost и IP", () => {
  const origin = "https://aicraft.agency";
  assert.equal(wwwRedirect(new URL("https://aicraft.agency/services"), origin), null);
  assert.equal(wwwRedirect(new URL("https://deploy.example.com/"), origin), null);
  assert.equal(wwwRedirect(new URL("https://example.com/"), origin), null);
  assert.equal(wwwRedirect(new URL("https://www.example.com/"), origin), null);
  assert.equal(wwwRedirect(new URL("http://localhost:4397/"), origin), null);
  assert.equal(wwwRedirect(new URL("http://www.localhost/"), "http://localhost:4321"), null);
  assert.equal(wwwRedirect(new URL("http://127.0.0.1:4397/"), "http://127.0.0.1:4321"), null);
});

test("www-редирект не образует петлю и всегда отдаёт https", () => {
  const target = wwwRedirect(new URL("http://www.aicraft.agency/path?q=1"), "https://aicraft.agency");
  assert.ok(target, "www-адрес должен редиректиться");
  assert.equal(new URL(target).protocol, "https:");
  assert.equal(new URL(target).hostname.startsWith("www."), false, `${target} остаётся на www`);
  // Повторная обработка результата ничего не меняет: второй переход не нужен.
  assert.equal(wwwRedirect(new URL(target), "https://aicraft.agency"), null);
  assert.equal(wwwRedirect(new URL("http://www.aicraft.agency/"), "https://www.aicraft.agency"), "https://aicraft.agency/");
});
