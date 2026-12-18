import test from "node:test";
import assert from "node:assert/strict";
import { verifyJwt, type Jwk } from "./jwt.ts";

const ISS = "https://x.supabase.co/auth/v1";
const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
const pub: Jwk = { ...(await crypto.subtle.exportKey("jwk", pair.publicKey)), kid: "k1" };
const find = async (kid: string) => (kid === "k1" ? pub : undefined);
const enc = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");

async function sign(claims: object, header: object = { alg: "ES256", kid: "k1", typ: "JWT" }) {
  const data = `${enc(header)}.${enc(claims)}`;
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, pair.privateKey, new TextEncoder().encode(data));
  return `${data}.${Buffer.from(sig).toString("base64url")}`;
}
const now = Date.now();
const good = { sub: "u1", email: "a@b.c", iss: ISS, aud: "authenticated", exp: Math.floor(now / 1000) + 3600 };

test("verifyJwt accepts a genuine token", async () => {
  assert.equal((await verifyJwt(await sign(good), find, { issuer: ISS }))?.sub, "u1");
});

test("verifyJwt rejects tampered, expired, foreign and malformed tokens", async () => {
  const t = await sign(good);
  const [h, , s] = t.split(".");
  assert.equal(await verifyJwt(`${h}.${enc({ ...good, sub: "admin" })}.${s}`, find, { issuer: ISS }), null, "tampered payload");
  assert.equal(await verifyJwt(await sign({ ...good, exp: Math.floor(now / 1000) - 1 }), find, { issuer: ISS }), null, "expired");
  assert.equal(await verifyJwt(t, find, { issuer: ISS, now: now + 3601_000 }), null, "expired by clock");
  assert.equal(await verifyJwt(await sign({ ...good, iss: "https://evil/auth/v1" }), find, { issuer: ISS }), null, "issuer");
  assert.equal(await verifyJwt(await sign({ ...good, aud: "anon" }), find, { issuer: ISS }), null, "audience");
  assert.equal(await verifyJwt(await sign(good, { alg: "ES256", kid: "other" }), find, { issuer: ISS }), null, "unknown key");
  assert.equal(await verifyJwt(`${enc({ alg: "none", kid: "k1" })}.${enc(good)}.`, find, { issuer: ISS }), null, "alg none");
  assert.equal(await verifyJwt("not.a.jwt.at.all", find, { issuer: ISS }), null, "malformed");
});
