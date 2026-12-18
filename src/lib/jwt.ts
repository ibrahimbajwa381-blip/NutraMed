/*
 * Verifies Supabase access tokens locally: ES256 signature against the project's public key (JWKS),
 * then expiry, issuer and audience. No secret is needed and no request goes to Supabase per check.
 */
export type Jwk = JsonWebKey & { kid?: string };
export type Claims = { sub: string; email?: string; exp: number; iss: string; aud: string | string[] };

const part = (s: string) => Buffer.from(s, "base64url");

/** The token's claims if it is genuine and valid at `now` (ms), else null. */
export async function verifyJwt(token: string, findKey: (kid: string) => Promise<Jwk | undefined>, opts: { issuer: string; now?: number }): Promise<Claims | null> {
  const [h, p, sig, extra] = token.split(".");
  if (!h || !p || !sig || extra !== undefined) return null;
  try {
    const header = JSON.parse(part(h).toString()) as { alg?: string; kid?: string };
    if (header.alg !== "ES256" || !header.kid) return null; // never trust "none" or a symmetric alg here
    const jwk = await findKey(header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, part(sig), new TextEncoder().encode(`${h}.${p}`));
    if (!ok) return null;
    const c = JSON.parse(part(p).toString()) as Claims;
    const aud = Array.isArray(c.aud) ? c.aud : [c.aud];
    if (typeof c.sub !== "string" || typeof c.exp !== "number" || c.exp * 1000 <= (opts.now ?? Date.now())) return null;
    if (c.iss !== opts.issuer || !aud.includes("authenticated")) return null;
    return c;
  } catch {
    return null;
  }
}
