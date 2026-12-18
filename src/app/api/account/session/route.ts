import type { NextRequest } from "next/server";
import { bad, readJson, signOut, userSignIn, withSession } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/api";
import { check } from "@/lib/validation";

/** POST /api/account/session { email, password } → signs a visitor in. Errors carry a `code` for translation. */
export async function POST(req: NextRequest) {
  if (rateLimited(`user-login:${clientIp(req.headers)}`, 10, 60_000)) return bad("Too many attempts. Try again in a minute.", 429, { code: "rate" });
  const body = await readJson(req, 10_000);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (check(email, ["required", "email"]) || !password) return bad("Email and password are required.", 400, { code: "invalid" });
  return withSession(await userSignIn(email, password));
}

/** DELETE /api/account/session → signs out (revokes the refresh token). */
export const DELETE = signOut;
