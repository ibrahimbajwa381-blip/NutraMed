import { test } from "node:test";
import assert from "node:assert/strict";
import { toCsv } from "./csv.ts";

test("toCsv escapes quotes, commas, newlines and formulas", () => {
  const csv = toCsv([{ a: 'He said "hi", ok', b: "line\nbreak", c: "=SUM(A1)" }], ["a", "b", "c"]);
  assert.equal(csv, 'a,b,c\r\n"He said ""hi"", ok","line\nbreak",\'=SUM(A1)');
});
