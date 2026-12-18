import { NextResponse } from "next/server";
import { bad } from "@/lib/auth";
import { PUBLIC, isOneOf } from "@/lib/api";
import { list } from "@/lib/db";

/** GET /api/content/{gallery|categories|videos|testimonials|milestones|studentWork} → visible items in display order. Public. */
export async function GET(_req: Request, ctx: RouteContext<"/api/content/[collection]">) {
  const { collection } = await ctx.params;
  if (!isOneOf(PUBLIC, collection)) return bad("Unknown collection", 404);
  return NextResponse.json((await list(collection)).filter((x) => x.visible !== false));
}
