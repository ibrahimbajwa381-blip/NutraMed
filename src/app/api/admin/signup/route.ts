import { NextResponse, type NextRequest } from "next/server";
import { bad, readJson, signUp, withSession } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/api";
import { check } from "@/lib/validation";

/**
 * POST /api/admin/signup { email, password } → creates an admin account. Only emails in ADMIN_EMAIL.
 *   200 { email } signed in · 202 { confirm: true } check your inbox · 403 not on the admin list · 409 exists
 */
export async function POST(req: NextRequest) {
  if (rateLimited(`signup:${clientIp(req.headers)}`, 5, 10 * 60_000)) return bad("Too many attempts. Try again later.", 429);
  const body = await readJson(req, 10_000);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (check(email, ["required", "email"])) return bad("Enter a valid email address.");
  if (password.length < 10) return bad("Use at least 10 characters for the password.");

  const r = await signUp(email, password, `${req.nextUrl.origin}/admin/login?confirmed=1`);
  if (r.ok === "confirm") return NextResponse.json({ confirm: true }, { status: 202 });
  return withSession(r);
}
