import { NextResponse, type NextRequest } from "next/server";
import { bad, guard, readJson } from "@/lib/auth";
import { uploadLink } from "@/lib/db";

/**
 * POST /api/admin/upload { name: "photo.jpg" } → { uploadUrl, url }.
 * Then PUT the file body to uploadUrl (with its Content-Type), and save `url` in the item.
 * Images → public "site-images" bucket; mp4/webm → private bucket, played through /api/media.
 */
export async function POST(req: NextRequest) {
  const denied = await guard(req);
  if (denied) return denied;
  const body = await readJson(req, 10_000);
  const m = typeof body?.name === "string" && body.name.toLowerCase().match(/\.(jpe?g|png|webp|mp4|webm)$/); // what the buckets accept
  if (!m) return bad("Only jpg, png, webp, mp4 or webm files");

  const file = `${crypto.randomUUID()}.${m[1]}`;
  if (m[1] === "mp4" || m[1] === "webm") {
    return NextResponse.json({ uploadUrl: await uploadLink("DR_aymend", `videos/${file}`), url: `/api/media/videos/${file}` });
  }
  const path = `images/uploads/${file}`;
  return NextResponse.json({
    uploadUrl: await uploadLink("site-images", path),
    url: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/site-images/${path}`,
  });
}
