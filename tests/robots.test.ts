import assert from "node:assert/strict";
import test from "node:test";
import { robotsDirective } from "../src/lib/seo.ts";

test("robots из CMS подчиняется isIndex и не подменяется дефолтом", () => {
  assert.equal(robotsDirective(false, "index,follow"), "noindex,follow");
  assert.equal(robotsDirective(false, undefined), "noindex,follow");
  assert.equal(robotsDirective(true, "index,follow"), "index,follow");
  assert.equal(robotsDirective(true, "noindex,nofollow"), "noindex,nofollow");
  assert.equal(robotsDirective(true, "  NOINDEX, NOFOLLOW  "), "NOINDEX, NOFOLLOW");
  assert.equal(robotsDirective(true, "   "), undefined);
  assert.equal(robotsDirective(true, null), undefined);
  assert.equal(robotsDirective(undefined, undefined), undefined);
  assert.equal(robotsDirective(undefined, "index,follow"), "index,follow");
});
