import { NextResponse } from "next/server";
import { readJson, bad } from "@/lib/auth";
import { clientIp, parseAgent, parseHit, rateLimited } from "@/lib/api";
import { get, save } from "@/lib/db";

/**
 * POST /api/track — one page view (FR-13 – FR-23). Builds the Visit records the Traffic page reads.
 *   { visitId, visitorId, page: "Home" | "About" | ..., source?, utm?, inquiry?, isOwner? }
 * City comes from Vercel's geo header; device, browser and bot flag from the User-Agent.
 */
export async function POST(req: Request) {
  // Local development shares the real database: browsing localhost must not show up as site traffic.
  if (process.env.NODE_ENV !== "production") return new Response(null, { status: 204 });
  if (rateLimited(`track:${clientIp(req.headers)}`, 120, 60_000)) return bad("Slow down", 429);
  const hit = parseHit((await readJson(req, 5_000)) ?? {});
  if (!hit) return bad("Invalid hit");

  const now = Date.now();
  const prev = await get("visits", hit.visitId);
  const visit = prev
    ? {
        ...prev,
        pages: (prev.pages as string[]).at(-1) === hit.page ? prev.pages : [...(prev.pages as string[]), hit.page].slice(0, 100),
        inquiry: prev.inquiry || hit.inquiry,
        durationSec: Math.round((now - (prev.start as number)) / 1000),
      }
    : {
        id: hit.visitId, visitorId: hit.visitorId, start: now, source: hit.source, utm: hit.utm,
        city: decodeURIComponent(req.headers.get("x-vercel-ip-city") ?? "") || "Unknown",
        ...parseAgent(req.headers.get("user-agent") ?? ""),
        pages: [hit.page], inquiry: hit.inquiry, durationSec: 0, isOwner: hit.isOwner,
      };
  await save("visits", [visit]);
  return new NextResponse(null, { status: 204 });
}
