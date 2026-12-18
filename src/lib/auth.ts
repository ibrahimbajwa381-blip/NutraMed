import { NextResponse, type NextRequest } from "next/server";
import { verifyJwt, type Jwk } from "./jwt.ts";

/*
 * Accounts through Supabase Auth: Supabase hashes passwords, rate-limits sign-ins and issues the tokens.
 * One session for everyone, in two httpOnly cookies:
 *  - ACCESS_COOKIE: the Supabase access token, a JWT (1 hour), verified locally on every request (see jwt.ts);
 *  - REFRESH_COOKIE: the refresh token (30 days); proxy.ts trades it for a new pair before the JWT expires.
 * Who is an admin is decided per request from ADMIN_EMAIL (comma-separated), never from the token,
 * so removing an email from the list locks that person out at once. Visitors use the same session for /account.
 */
export const ACCESS_COOKIE = "session";
export const REFRESH_COOKIE = "refresh";
const REFRESH_DAYS = 30;

const base = () => process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = () => process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
const adminEmails = () => (process.env.ADMIN_EMAIL ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
export const isAdmin = (email?: string) => !!email && adminEmails().includes(email.toLowerCase());

/** `code` lets the visitor pages show the message in Urdu; `error` is the English text. */
export type AuthCode = "invalid" | "unconfirmed" | "rate" | "exists" | "weak" | "disabled" | "failed" | "not_admin" | "not_set_up";
type Fail = { ok: false; status: number; code: AuthCode; error: string };
type Session = { ok: true; token: string; refresh: string; maxAge: number; email: string; id: string };
export type AuthResult = Session | Fail;
const fail = (status: number, code: AuthCode, error: string): Fail => ({ ok: false, status, code, error });
const NOT_SET_UP = fail(503, "not_set_up", "Admin login is not set up on the server (ADMIN_EMAIL is missing).");
const NOT_ALLOWED = (email: string) => fail(403, "not_admin", `${email} is not on the admin list. Ask TechCognify support to add it.`);
const EXISTS = fail(409, "exists", "An account with this email already exists. Sign in instead.");

type TokenReply = { access_token?: string; refresh_token?: string; expires_in?: number; user?: { email?: string; id?: string } };
const session = (s: TokenReply): Session => ({ ok: true, token: s.access_token!, refresh: s.refresh_token!, maxAge: s.expires_in!, email: s.user!.email!, id: s.user!.id! });

async function passwordSignIn(email: string, password: string): Promise<AuthResult> {
  const res = await fetch(`${base()}/auth/v1/token?grant_type=password`, {
    method: "POST", headers: { apikey: anon(), "Content-Type": "application/json" }, body: JSON.stringify({ email, password }), cache: "no-store",
  });
  const s = (await res.json().catch(() => ({}))) as TokenReply & { error_code?: string };
  if (res.ok) return session(s);
  if (s.error_code === "email_not_confirmed") return fail(403, "unconfirmed", "Confirm your email first: open the link we sent you, then sign in.");
  if (res.status === 429) return fail(429, "rate", "Too many attempts. Try again in a minute.");
  return fail(401, "invalid", "Email or password is incorrect.");
}

/** Creates the account; signs in straight away when the project does not require email confirmation. */
async function createAccount(email: string, password: string, confirmUrl: string): Promise<AuthResult | { ok: "confirm" }> {
  const res = await fetch(`${base()}/auth/v1/signup?redirect_to=${encodeURIComponent(confirmUrl)}`, {
    method: "POST", headers: { apikey: anon(), "Content-Type": "application/json" }, body: JSON.stringify({ email, password }), cache: "no-store",
  });
  const s = (await res.json().catch(() => ({}))) as { access_token?: string; msg?: string; error_code?: string; identities?: unknown[]; user?: { identities?: unknown[] } };
  if (!res.ok) {
    if (s.error_code === "user_already_exists") return EXISTS;
    if (s.error_code === "weak_password") return fail(400, "weak", s.msg ?? "Choose a stronger password.");
    if (s.error_code === "signup_disabled") return fail(403, "disabled", "Sign-ups are turned off in Supabase (Authentication → Sign In / Providers).");
    return fail(res.status === 429 ? 429 : 400, res.status === 429 ? "rate" : "failed", s.msg ?? "Could not create the account.");
  }
  // Supabase hides an existing account behind a fake success with no identities.
  if ((s.user ?? s).identities?.length === 0) return EXISTS;
  return s.access_token ? passwordSignIn(email, password) : { ok: "confirm" };
}

export async function signIn(email: string, password: string): Promise<AuthResult> {
  if (!adminEmails().length) return NOT_SET_UP;
  const r = await passwordSignIn(email, password);
  return r.ok && !isAdmin(r.email) ? NOT_ALLOWED(email) : r;
}

export async function signUp(email: string, password: string, confirmUrl: string) {
  if (!adminEmails().length) return NOT_SET_UP;
  if (!isAdmin(email)) return NOT_ALLOWED(email);
  return createAccount(email, password, confirmUrl);
}

/** Visitor accounts: anyone can sign up and sign in. */
export const userSignIn = passwordSignIn;

/**
 * Visitor sign-up lands straight on the profile: the account is created already confirmed (no email step).
 * shortcut: the email is not verified, so someone could sign up with an address that isn't theirs;
 * fine while the account only holds a profile, switch back to createAccount() if it ever holds more.
 */
export async function userSignUp(email: string, password: string): Promise<AuthResult> {
  const key = process.env.supabase_key ?? "";
  const res = await fetch(`${base()}/auth/v1/admin/users`, {
    method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, email_confirm: true }), cache: "no-store",
  });
  const s = (await res.json().catch(() => ({}))) as { msg?: string; error_code?: string };
  if (!res.ok) {
    if (s.error_code === "email_exists" || s.error_code === "user_already_exists") return EXISTS;
    if (s.error_code === "weak_password") return fail(400, "weak", s.msg ?? "Choose a stronger password.");
    return fail(res.status === 429 ? 429 : 400, res.status === 429 ? "rate" : "failed", s.msg ?? "Could not create the account.");
  }
  return passwordSignIn(email, password);
}

/* Public keys that sign the tokens, cached; fetched again (at most once a minute) when Supabase rotates to an unknown key. */
let jwks: { keys: Jwk[]; at: number } | null = null;
async function findKey(kid: string) {
  const known = () => jwks?.keys.find((k) => k.kid === kid);
  if (known() && Date.now() - jwks!.at < 3_600_000) return known();
  if (!jwks || Date.now() - jwks.at > 60_000) {
    const res = await fetch(`${base()}/auth/v1/.well-known/jwks.json`, { cache: "no-store" }).catch(() => null);
    if (res?.ok) jwks = { keys: ((await res.json()) as { keys?: Jwk[] }).keys ?? [], at: Date.now() };
  }
  return known();
}

/** { id, email } from a genuine, unexpired access token, else null. `ahead` ms counts a token about to expire as expired. */
export async function verifyToken(token: string | undefined, ahead = 0) {
  if (!token || !base()) return null;
  const c = await verifyJwt(token, findKey, { issuer: `${base()}/auth/v1`, now: Date.now() + ahead });
  return c?.email ? { id: c.sub, email: c.email } : null;
}

/* Several requests can arrive with the same expired session at once (the admin loads 9 lists): share one refresh. */
const refreshing = new Map<string, Promise<AuthResult>>();
/** Trades a refresh token for a new session. Supabase rotates it: the old one stops working. */
export function refreshSession(refresh: string): Promise<AuthResult> {
  let p = refreshing.get(refresh);
  if (!p) {
    p = fetch(`${base()}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST", headers: { apikey: anon(), "Content-Type": "application/json" }, body: JSON.stringify({ refresh_token: refresh }), cache: "no-store",
    })
      .then(async (res) => (res.ok ? session((await res.json()) as TokenReply) : fail(401, "invalid", "Session expired. Sign in again.")))
      .catch(() => fail(503, "failed", "Could not reach the sign-in service."))
      .finally(() => setTimeout(() => refreshing.delete(refresh), 10_000));
    refreshing.set(refresh, p);
  }
  return p;
}

/** The signed-in person ({ id, email }), or null. */
export const currentUser = (req: NextRequest) => verifyToken(req.cookies.get(ACCESS_COOKIE)?.value);

/** The signed-in admin's email, or null. */
export async function currentAdmin(req: NextRequest) {
  const u = await currentUser(req);
  return u && isAdmin(u.email) ? u.email : null;
}

/** Use at the top of every admin handler: `const denied = await guard(req); if (denied) return denied;` */
export async function guard(req: NextRequest) {
  return (await currentAdmin(req)) ? null : NextResponse.json({ error: "Not signed in" }, { status: 401 });
}

/** Request JSON body as an object, or null when missing, malformed or over the size cap. */
export async function readJson(req: Request, maxBytes = 1_000_000): Promise<Record<string, unknown> | null> {
  const text = await req.text().catch(() => "");
  if (!text || text.length > maxBytes) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
}

export const bad = (error: string, status = 400, extra?: object) => NextResponse.json({ error, ...extra }, { status });

const cookieOpts = (maxAge: number) => ({ httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge });

/** Puts a session in the cookies of a response (sign-in, sign-up, refresh). */
export function setSession(res: NextResponse, s: Session) {
  res.cookies.set(ACCESS_COOKIE, s.token, cookieOpts(s.maxAge));
  res.cookies.set(REFRESH_COOKIE, s.refresh, cookieOpts(REFRESH_DAYS * 86_400));
  return res;
}

export function clearSession(res: NextResponse) {
  res.cookies.delete(ACCESS_COOKIE);
  res.cookies.delete(REFRESH_COOKIE);
  return res;
}

/** Turns a sign-in result into the response: sets the session cookies on success. `admin` tells the page where to go. */
export function withSession(r: AuthResult) {
  if (!r.ok) return bad(r.error, r.status, { code: r.code });
  return setSession(NextResponse.json({ email: r.email, admin: isAdmin(r.email) }), r);
}

/** Signs out everywhere this session reached: Supabase revokes the refresh token, then the cookies go. */
export async function signOut(req: NextRequest) {
  const token = req.cookies.get(ACCESS_COOKIE)?.value;
  if (token && base()) {
    await fetch(`${base()}/auth/v1/logout?scope=local`, { method: "POST", headers: { apikey: anon(), Authorization: `Bearer ${token}` }, cache: "no-store" }).catch(() => {});
  }
  return clearSession(NextResponse.json({ ok: true }));
}
