import { test } from "node:test";
import assert from "node:assert/strict";
import { localePath, switchLocalePath } from "./i18n.ts";

test("switchLocalePath keeps the page", () => {
  assert.equal(switchLocalePath("/en/journey", "ur"), "/ur/journey");
  assert.equal(switchLocalePath("/ur/journey", "en"), "/journey");
  assert.equal(localePath("en", "/about"), "/about");
  assert.equal(localePath("ur"), "/ur");
  assert.equal(switchLocalePath("/ur", "en"), "/");
  assert.equal(switchLocalePath("/gallery", "ur"), "/ur/gallery");
  assert.equal(switchLocalePath("/", "ur"), "/ur");
  assert.equal(switchLocalePath("/english", "ur"), "/ur/english");
});
