import { NextResponse } from "next/server";
import { bad, readJson } from "@/lib/auth";
import { clientIp, parseInquiry, rateLimited } from "@/lib/api";
import { save } from "@/lib/db";
import { departments } from "@/lib/institution";

// Appointments only for a general consultation or an operational department.
const bookable = ["general", ...departments.filter((d) => d.status === "operational").map((d) => d.slug)];

/**
 * POST /api/inquiries — public enquiry forms: contact, appointment, course, collaboration
 *   (fields per kind: parseInquiry in src/lib/api.ts).
 *   website:  honeypot; when filled the request "succeeds" and nothing is stored.
 * → 201 { ok: true } | 400 { error, fields: { name: "required", ... } } | 429
 */
export async function POST(req: Request) {
  const body = await readJson(req, 20_000);
  if (!body) return bad("Send the form as JSON");
  if (body.website) return NextResponse.json({ ok: true }, { status: 201 });
  if (rateLimited(`inquiry:${clientIp(req.headers)}`, 5, 10 * 60_000)) return bad("Too many messages. Please try again later.", 429);

  const r = parseInquiry(body, Date.now(), bookable);
  if (r.errors) return bad("Please check the form", 400, { fields: r.errors });
  await save("inquiries", [{ id: crypto.randomUUID(), ...r.inquiry }]);
  return NextResponse.json({ ok: true }, { status: 201 });
}
