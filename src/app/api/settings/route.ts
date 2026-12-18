import { revalidateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/published";
import { NextResponse, type NextRequest } from "next/server";
import { bad, guard, readJson } from "@/lib/auth";
import { get, save } from "@/lib/db";
import { settings as defaults } from "@/lib/site";

/** GET /api/settings → site settings: contacts, socials, announcement (FR-34). Public. */
export async function GET() {
  return NextResponse.json({ ...defaults, ...(await get("settings", "site")), id: undefined });
}

/** PUT /api/settings { ...settings } → saves them. Admin only. Send the whole object (the announcement is part of it). */
export async function PUT(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await readJson(req, 50_000);
  if (!body || Array.isArray(body)) return bad("Send the settings as a JSON object");
  const known = Object.fromEntries(Object.keys(defaults).filter((k) => k in body).map((k) => [k, body[k]]));
  await save("settings", [{ ...known, id: "site" }]);
  revalidateTag(CONTENT_TAG, { expire: 0 }); // public pages show the change on the next visit
  return NextResponse.json(known);
}
