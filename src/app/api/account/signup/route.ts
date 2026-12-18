import { NextResponse, type NextRequest } from "next/server";
import { bad, isAdmin, readJson, signUp, userSignUp, withSession } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/api";
import { check } from "@/lib/validation";

/**
 * POST /api/account/signup { email, password, lang? } → creates a visitor account.
 *   200 { email, admin } signed in (session cookie set) · 202 { confirm: true } admin must confirm by email · 409 { code: "exists" }
 */
export async function POST(req: NextRequest) {
  if (rateLimited(`user-signup:${clientIp(req.headers)}`, 5, 10 * 60_000)) return bad("Too many attempts. Try again later.", 429, { code: "rate" });
  const body = await readJson(req, 10_000);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (check(email, ["required", "email"])) return bad("Enter a valid email address.", 400, { code: "invalid" });
  if (password.length < 8) return bad("Use at least 8 characters for the password.", 400, { code: "weak" });

  // Admin emails keep the email-confirmed admin sign-up, so nobody else can claim an admin address first.
  if (isAdmin(email)) {
    if (password.length < 10) return bad("Use at least 10 characters for an admin password.", 400, { code: "weak" });
    const r = await signUp(email, password, `${req.nextUrl.origin}/admin/login?confirmed=1`);
    return r.ok === "confirm" ? NextResponse.json({ confirm: true }, { status: 202 }) : withSession(r);
  }
  return withSession(await userSignUp(email, password));
}
