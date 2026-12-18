import { revalidateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/published";
import { NextResponse, type NextRequest } from "next/server";
import { bad, guard, readJson } from "@/lib/auth";
import { EDITABLE, READABLE, isId, isOneOf } from "@/lib/api";
import { count, list, replace, save, type Item } from "@/lib/db";
import { toCsv } from "@/lib/csv";

type Ctx = RouteContext<"/api/admin/[collection]">;
const DAY = 86_400_000;

/**
 * GET /api/admin/{collection} → Item[] in display order.
 *   collections: gallery, categories, videos, testimonials, milestones, studentWork, events, inquiries, visits
 *   ?days=N         only items created in the last N days (traffic: visits?days=30)
 *   ?format=csv     inquiries only: download as CSV (FR-33)
 */
export async function GET(req: NextRequest, ctx: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { collection } = await ctx.params;
  if (!isOneOf(READABLE, collection)) return bad("Unknown collection", 404);

  const days = Number(req.nextUrl.searchParams.get("days"));
  const items = await list(collection, days > 0 ? new Date(Date.now() - days * DAY) : undefined);

  if (collection === "inquiries" && req.nextUrl.searchParams.get("format") === "csv") {
    const cols = ["createdAt", "kind", "status", "name", "phone", "email", "city", "subject", "message", "interestType", "language", "sourcePage"];
    const rows = items.map((x) => ({ ...x, createdAt: new Date(x.createdAt as number).toISOString() }) as Record<string, string>);
    return new NextResponse(toCsv(rows, cols), {
      headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="inquiries-${new Date().toISOString().slice(0, 10)}.csv"` },
    });
  }
  return NextResponse.json(items);
}

/** POST /api/admin/{collection} { ...item } → adds one item at the end. `id` is generated when missing. */
export async function POST(req: NextRequest, ctx: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { collection } = await ctx.params;
  if (!isOneOf(EDITABLE, collection)) return bad("This collection cannot be added to", 405);
  const body = await readJson(req);
  if (!body || Array.isArray(body)) return bad("Send the item as a JSON object");
  const item = { ...body, id: isId(body.id) ? body.id : crypto.randomUUID() } as Item;
  await save(collection, [item], await count(collection));
  revalidateTag(CONTENT_TAG, { expire: 0 }); // public pages show the change on the next visit
  return NextResponse.json(item, { status: 201 });
}

/** PUT /api/admin/{collection} [ ...items ] → replaces the whole list; array order becomes display order (reorder, bulk edit). */
export async function PUT(req: NextRequest, ctx: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { collection } = await ctx.params;
  if (!isOneOf(EDITABLE, collection)) return bad("This collection cannot be replaced", 405);
  const body = await readJson(req, 4_000_000);
  if (!Array.isArray(body)) return bad("Send the full list as a JSON array");
  if (!body.every((x) => x && typeof x === "object" && isId(x.id))) return bad("Every item needs an id (letters, digits, - or _)");
  if (new Set(body.map((x) => x.id)).size !== body.length) return bad("Duplicate ids");
  await replace(collection, body as Item[]);
  revalidateTag(CONTENT_TAG, { expire: 0 }); // public pages show the change on the next visit
  return NextResponse.json(body);
}
