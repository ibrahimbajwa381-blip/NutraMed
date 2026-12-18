import { NextResponse } from "next/server";

const BUCKET = "DR_aymend";
const TTL = 60 * 60; // seconds a signed link stays valid

/**
 * Serves files from the private Supabase Storage bucket: answers with a redirect to a short-lived
 * signed URL, so the bucket stays private and the secret key never reaches the browser.
 * The browser then streams (and seeks within) the file straight from Supabase.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const key = path.join("/");
  // Only media folders, plain file names: no "..", no other buckets.
  if (!/^videos\/[\w-]+\.(mp4|webm)$/.test(key)) return new NextResponse("Not found", { status: 404 });

  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.supabase_key;
  if (!base || !secret) return new NextResponse("Storage not configured", { status: 503 });

  const res = await fetch(`${base}/storage/v1/object/sign/${BUCKET}/${key}`, {
    method: "POST",
    headers: { apikey: secret, Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
    body: JSON.stringify({ expiresIn: TTL }),
    cache: "no-store",
  });
  if (!res.ok) return new NextResponse("Not found", { status: 404 });
  const { signedURL } = (await res.json()) as { signedURL: string };

  return NextResponse.redirect(`${base}/storage/v1${signedURL}`, {
    status: 307,
    // Let the browser reuse the redirect for most of the link's life, never a shared cache.
    headers: { "Cache-Control": `private, max-age=${TTL - 300}` },
  });
}
