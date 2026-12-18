import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, localePath, type Locale } from "@/lib/i18n";
import { ACCESS_COOKIE, REFRESH_COOKIE, clearSession, isAdmin, refreshSession, setSession, verifyToken } from "@/lib/auth";

/*
 * Runs before every page and API request:
 * 1. keeps the session alive: a missing or nearly expired access token is renewed from the refresh token,
 *    and the new token is passed on to the page/API in this same request;
 * 2. guards pages on the server: /admin needs an admin, /dashboard a signed-in person; /account and
 *    /admin/login send someone already signed in straight on;
 * 3. language URLs: English at unprefixed URLs (/about), Urdu at /ur/...; /en/... redirects to the clean URL.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  let user = await verifyToken(request.cookies.get(ACCESS_COOKIE)?.value, 60_000);
  let renewed: Awaited<ReturnType<typeof refreshSession>> | null = null;
  const refresh = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!user && refresh) {
    renewed = await refreshSession(refresh);
    if (renewed.ok) {
      user = { id: renewed.id, email: renewed.email };
      request.cookies.set(ACCESS_COOKIE, renewed.token);
      request.cookies.set(REFRESH_COOKIE, renewed.refresh);
    } else if (renewed.status === 401) {
      request.cookies.delete(ACCESS_COOKIE);
      request.cookies.delete(REFRESH_COOKIE);
    }
  }
  const headers = new Headers(request.headers);
  headers.set("cookie", request.cookies.toString());
  // Every response carries the renewed cookies, or clears a session Supabase no longer accepts.
  const done = (res: NextResponse) => (renewed?.ok ? setSession(res, renewed) : renewed?.status === 401 ? clearSession(res) : res);
  const go = (path: string) => done(NextResponse.redirect(new URL(path, request.url)));
  const admin = !!user && isAdmin(user.email);

  if (pathname.startsWith("/api/")) return done(NextResponse.next({ request: { headers } }));
  if (pathname === "/admin/login") return admin ? go("/admin") : done(NextResponse.next({ request: { headers } }));
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return admin ? done(NextResponse.next({ request: { headers } })) : go("/admin/login");

  const first = pathname.split("/")[1];
  const lang: Locale = first === "ur" ? "ur" : defaultLocale;
  const page = (first === "ur" ? pathname.slice(3) : pathname) || "/";
  if (page === "/dashboard" && !user) return go(localePath(lang, "/account"));
  if ((page === "/account" || page === "/login") && user) return go(admin ? "/admin" : localePath(lang, "/dashboard"));

  if (first === "ur") return done(NextResponse.next({ request: { headers } }));
  const url = request.nextUrl.clone();
  if (first === defaultLocale) {
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return done(NextResponse.redirect(url, 308));
  }
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return done(NextResponse.rewrite(url, { request: { headers } }));
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension (images, videos, fonts).
  matcher: ["/((?!_next|sitemap.xml|robots.txt|.*\\..*).*)"],
};
