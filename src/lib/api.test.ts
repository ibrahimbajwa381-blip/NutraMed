import { test } from "node:test";
import assert from "node:assert/strict";
import { isId, parseAgent, parseHit, parseInquiry, rateLimited } from "./api.ts";

test("parseInquiry validates contact and interest forms", () => {
  assert.deepEqual(Object.keys(parseInquiry({ kind: "contact" }).errors!), ["name", "phone", "subject", "message"]);
  const c = parseInquiry({ name: " Sara ", phone: "0300 1234567", subject: "Fees", message: "Hello, I have a question.", status: "Closed" }, 5);
  assert.equal(c.inquiry!.name, "Sara");
  assert.equal(c.inquiry!.status, "New"); // client cannot set status
  assert.equal(c.inquiry!.createdAt, 5);
  const i = parseInquiry({ kind: "interest", name: "A", phone: "+92 300 1234567", city: "Lahore", interest: "course", language: "ur" });
  assert.equal(i.inquiry!.interestType, "course");
  assert.equal(i.inquiry!.sourcePage, "Upcoming Plans");
  assert.equal(parseInquiry({ kind: "interest", name: "A", phone: "12", city: "X" }).errors!.phone, "phone");
});

test("parseInquiry validates appointment, course and collaboration forms", () => {
  const ok = { name: "Sara", phone: "0321 6809475", message: "Back pain", consent: "yes" };
  assert.deepEqual(Object.keys(parseInquiry({ kind: "appointment" }).errors!), ["name", "phone", "department", "message", "consent"]);
  // a department that is not operational cannot be booked
  assert.equal(parseInquiry({ kind: "appointment", ...ok, department: "hydrotherapy" }).errors!.department, "required");
  const a = parseInquiry({ kind: "appointment", ...ok, department: "hydrotherapy", date: "2027-01-05", time: "dinner" }, 1, ["general", "hydrotherapy"]).inquiry!;
  assert.equal(a.time, ""); // unknown slot dropped
  assert.equal(a.sourcePage, "Contact");
  assert.equal(parseInquiry({ kind: "appointment", ...ok, department: "general", date: "05/01/2027" }).errors!.date, "required");
  assert.equal(parseInquiry({ kind: "course", name: "A", phone: "03001234567", course: "Hijama" }).inquiry!.sourcePage, "Academy of Tibb");
  const c = parseInquiry({ kind: "collaboration", name: "A", phone: "03001234567", organisation: "IUB", email: "x", collabType: "spam", message: "Joint research project" });
  assert.deepEqual(Object.keys(c.errors!), ["email", "collabType"]);
});

test("rateLimited allows max hits per window", () => {
  const k = `t${Math.random()}`;
  for (let n = 0; n < 3; n++) assert.equal(rateLimited(k, 3, 1000, 0), false);
  assert.equal(rateLimited(k, 3, 1000, 10), true);
  assert.equal(rateLimited(k, 3, 1000, 1001), false); // new window
});

test("parseHit and parseAgent", () => {
  assert.equal(parseHit({ visitId: "v1", visitorId: "u1", page: "Nope" }), null);
  assert.equal(parseHit({ visitId: "../x", visitorId: "u1", page: "Home" }), null);
  assert.equal(parseHit({ visitId: "v1", visitorId: "u1", page: "Home", source: "Hacker" })!.source, "Direct");
  assert.deepEqual(parseAgent("Mozilla/5.0 (iPhone) AppleWebKit Version/17 Mobile Safari/604.1"), { device: "Mobile", browser: "Safari", isBot: false });
  assert.equal(parseAgent("Googlebot/2.1").isBot, true);
  assert.equal(isId("g1"), true);
  assert.equal(isId('a"b'), false);
});

test("parseProfile keeps known fields and validates", async () => {
  const { parseProfile } = await import("./api.ts");
  assert.deepEqual(parseProfile({}).errors, { name: "required" });
  assert.equal(parseProfile({ name: "A", phone: "12" }).errors!.phone, "phone");
  const p = parseProfile({ name: " Sara ", phone: "", city: "Lahore", language: "ur", role: "admin" }).profile!;
  assert.deepEqual(p, { name: "Sara", phone: "", city: "Lahore", language: "ur" }); // unknown fields dropped
});
