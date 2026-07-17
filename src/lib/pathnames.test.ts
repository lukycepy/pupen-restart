import test from "node:test";
import assert from "node:assert/strict";

import { replaceLocaleInPath, withLocale } from "@/lib/pathnames";

test("withLocale prefixes the locale to the root path", () => {
  assert.equal(withLocale("cs"), "/cs");
  assert.equal(withLocale("en", "/kontakt"), "/en/kontakt");
});

test("replaceLocaleInPath swaps an existing locale segment", () => {
  assert.equal(replaceLocaleInPath("/cs/o-nas", "en"), "/en/o-nas");
});

test("replaceLocaleInPath adds a locale when none is present", () => {
  assert.equal(replaceLocaleInPath("/kontakt", "cs"), "/cs/kontakt");
});
