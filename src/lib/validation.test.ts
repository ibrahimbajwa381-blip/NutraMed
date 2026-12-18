import { test } from "node:test";
import assert from "node:assert/strict";
import { check, validate } from "./validation.ts";

test("required / email / phone / min", () => {
  assert.equal(check("  ", ["required"]), "required");
  assert.equal(check("a@b", ["email"]), "email");
  assert.equal(check("a@b.pk", ["email"]), undefined);
  assert.equal(check("0300 1234567", ["phone"]), undefined);
  assert.equal(check("+92 300-1234567", ["phone"]), undefined);
  assert.equal(check("12345", ["phone"]), "phone");
  assert.equal(check("abc 1234567890", ["phone"]), "phone");
  assert.equal(check("short", ["min10"]), "min");
  assert.equal(check("", ["optional-email"]), undefined);
});

test("validate returns only failing fields", () => {
  const e = validate({ name: "", email: "x@y.com" }, { name: ["required"], email: ["required", "email"] });
  assert.deepEqual(e, { name: "required" });
});
