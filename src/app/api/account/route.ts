import { NextResponse, type NextRequest } from "next/server";
import { bad, currentUser, isAdmin, readJson } from "@/lib/auth";
import { parseProfile } from "@/lib/api";
import { get, save } from "@/lib/db";

/**
 * GET /api/account → { email, profile } of the signed-in visitor (profile null until first saved).
 * Signed out → 200 { email: null, profile: null }: forms call this on every visit, and a 401 would log a console error.
 */
export async function GET(req: NextRequest) {
  const user = await currentUser(req);
  if (!user) return NextResponse.json({ email: null, profile: null }, { headers: { "Cache-Control": "private, no-store" } });
  const saved = await get("profiles", user.id);
  return NextResponse.json({ email: user.email, admin: isAdmin(user.email), profile: saved ? { name: saved.name, phone: saved.phone, city: saved.city, language: saved.language } : null });
}

/** PUT /api/account { name, phone?, city?, language } → saves the visitor's profile. */
export async function PUT(req: NextRequest) {
  const user = await currentUser(req);
  if (!user) return bad("Not signed in", 401);
  const r = parseProfile((await readJson(req, 5_000)) ?? {});
  if (r.errors) return bad("Please check the form", 400, { fields: r.errors });
  await save("profiles", [{ id: user.id, email: user.email, ...r.profile }]);
  return NextResponse.json({ email: user.email, profile: r.profile });
}
