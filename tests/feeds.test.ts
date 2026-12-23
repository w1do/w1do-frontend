import assert from "node:assert/strict";
import test from "node:test";
import { normalizeFeedPath } from "../src/lib/server/w1do/feeds.ts";

test("feed paths are normalized and limited to xml and atom", () => {
  assert.equal(normalizeFeedPath("/blog.xml"), "blog.xml");
  assert.equal(normalizeFeedPath("/BLOG.XML"), "blog.xml");
  assert.equal(normalizeFeedPath("/news/feed.xml"), "news/feed.xml");
  assert.equal(normalizeFeedPath("/feed.atom"), "feed.atom");
  for (const path of ["/blog", "/robots.txt", "/blog.xml.bak", "/.xml", "/feed.xml?x=1", "/feed.xml/"]) {
    assert.equal(normalizeFeedPath(path), undefined, path);
  }
});

test("unsafe and reserved paths are not treated as feeds", () => {
  for (const path of [
    "/../blog.xml", "/news/../feed.xml", "/%2e%2e/feed.xml", "/a\\b.xml", "//blog.xml",
    "/news//feed.xml", "/a b.xml", "/sitemap.xml", "/sitemap-index.xml", "/api/feed.xml",
    "/images/feed.xml", "/_astro/feed.xml",
  ]) {
    assert.equal(normalizeFeedPath(path), undefined, path);
  }
});
