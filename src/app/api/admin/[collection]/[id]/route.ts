import { revalidateTag } from "next/cache";
import { CONTENT_TAG } from "@/lib/published";
import { NextResponse, type NextRequest } from "next/server";
import { bad, guard, readJson } from "@/lib/auth";
import { EDITABLE, READABLE, STATUSES, isOneOf } from "@/lib/api";
import { get, list, remove, save } from "@/lib/db";

type Ctx = RouteContext<"/api/admin/[collection]/[id]">;

/** GET /api/admin/{collection}/{id} → one item. */
export async function GET(req: NextRequest, ctx: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { collection, id } = await ctx.params;
  const item = isOneOf(READABLE, collection) ? await get(collection, id) : undefined;
  return item ? NextResponse.json(item) : bad("Not found", 404);
}

/**
 * PATCH /api/admin/{collection}/{id} { ...fields } → merges the fields into the item.
 * inquiries: only { status: "New" | "Contacted" | "Closed" } (FR-32).
 */
export async function PATCH(req: NextRequest, ctx: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { collection, id } = await ctx.params;
  if (!isOneOf(EDITABLE, collection) && collection !== "inquiries") return bad("This collection cannot be edited", 405);
  const body = await readJson(req);
  if (!body || Array.isArray(body)) return bad("Send the changed fields as a JSON object");
  if (collection === "inquiries" && !isOneOf(STATUSES, body.status)) return bad(`status must be one of ${STATUSES.join(", ")}`);

  const items = await list(collection);
  const at = items.findIndex((x) => x.id === id);
  if (at < 0) return bad("Not found", 404);
  const item = { ...items[at], ...(collection === "inquiries" ? { status: body.status } : body), id };
  await save(collection, [item], collection === "inquiries" ? 0 : at);
  revalidateTag(CONTENT_TAG, { expire: 0 }); // public pages show the change on the next visit
  return NextResponse.json(item);
}

/** DELETE /api/admin/{collection}/{id} → removes the item (inquiries too, FR-32). */
export async function DELETE(req: NextRequest, ctx: Ctx) {
  const denied = await guard(req);
  if (denied) return denied;
  const { collection, id } = await ctx.params;
  if (!isOneOf(EDITABLE, collection) && collection !== "inquiries") return bad("This collection cannot be edited", 405);
  if (!(await remove(collection, id))) return bad("Not found", 404);
  revalidateTag(CONTENT_TAG, { expire: 0 }); // public pages show the change on the next visit
  return new NextResponse(null, { status: 204 });
}
