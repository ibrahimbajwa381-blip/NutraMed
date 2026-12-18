import { NextResponse, type NextRequest } from "next/server";
import { bad, currentAdmin, readJson, signIn, signOut, withSession } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/api";
import { check } from "@/lib/validation";

/** GET /api/admin/session → { email } of the signed-in admin, or 401. */
export async function GET(req: NextRequest) {
  const email = await currentAdmin(req);
  return email ? NextResponse.json({ email }) : bad("Not signed in", 401);
}

/** POST /api/admin/session { email, password } → signs in and sets the session cookie. */
export async function POST(req: NextRequest) {
  if (rateLimited(`login:${clientIp(req.headers)}`, 5, 60_000)) return bad("Too many attempts. Try again in a minute.", 429);
  const body = await readJson(req, 10_000);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (check(email, ["required", "email"]) || !password) return bad("Email and password are required.");

  return withSession(await signIn(email, password));
}

/** DELETE /api/admin/session → signs out (revokes the refresh token). */
export const DELETE = signOut;
